import { callLLM } from './llmClient.js';
import { getSession, addToSession, buildContextSummary } from '../learn/contextMemory.js';
import { loadCacheToMemory } from '../cache/cacheService.js';
import { logger } from '../server/app.js';

/**
 * Agentic LLM System
 * 
 * This implements a ReAct (Reasoning + Acting) pattern where:
 * 1. LLM reasons about what to do
 * 2. System executes tools based on reasoning
 * 3. LLM synthesizes final response
 */

/**
 * Process query with agentic approach
 */
export async function processAgenticQuery({ text, contextDocs, tools, sessionId }) {
  try {
    logger.info('Agentic LLM: Processing query with ReAct pattern');
    
    // Ensure cache is loaded for tools that depend on it
    try {
      await loadCacheToMemory();
    } catch (error) {
      logger.warn('Agentic LLM: Cache already loaded or load failed:', error.message);
    }
    
    // Get conversation context
    const conversationContext = sessionId ? buildContextSummary(sessionId) : '';
    
    // Step 1: Determine intent and required tools (with context)
    const plan = await planActions(text, contextDocs, tools, conversationContext);
    
    logger.debug('Agentic LLM: Plan:', plan);
    
    // Step 2: Execute tools based on plan
    const toolResults = await executeTools(plan.actions, tools);
    
    logger.debug('Agentic LLM: Tool results:', toolResults.map(tr => ({ tool: tr.tool, success: tr.success })));
    
    // Step 3: Generate final response with tool results
    const finalResponse = await synthesizeResponse(text, plan, toolResults, contextDocs, conversationContext);
    
    // Step 4: Store in session memory
    if (sessionId) {
      const entities = extractEntitiesFromResults(toolResults);
      addToSession(sessionId, {
        userQuery: text,
        llmResponse: finalResponse.message,
        toolsUsed: toolResults.map(tr => tr.tool),
        entities
      });
    }
    
    return {
      message: finalResponse.message,
      toolCalls: toolResults.map(tr => tr.tool),
      toolResults: toolResults,
      reasoning: plan.reasoning,
      sessionId,
      timestamp: new Date().toISOString(),
      provider: 'agentic',
      model: 'react-pattern'
    };
    
  } catch (error) {
    logger.error('Agentic LLM: Error:', error);
    throw error;
  }
}

/**
 * Step 1: Plan what actions to take
 */
async function planActions(text, contextDocs, tools) {
  const planningPrompt = `You are a database query planner. Analyze the user's question and determine what tools to use.

User Question: "${text}"

Available Tools:
- schemaSearch: Find tables and columns
- getTableInfo: Get detailed table information
- getColumnInfo: Get detailed column information
- searchRelationships: Find table relationships
- planSQL: Generate SQL query
- executeSQL: Run SQL query
- getLearningInsights: Get query history insights
- validateQueryResult: Validate query results

Respond with a JSON plan:
{
  "reasoning": "Brief explanation of what you'll do",
  "actions": [
    {"tool": "schemaSearch", "args": {"text": "reservations"}},
    {"tool": "executeSQL", "args": {"sql": "SELECT ..."}}
  ]
}

Think step by step:
1. What is the user asking for?
2. Do I need to search for tables first?
3. Do I need to generate SQL?
4. Do I need to execute a query?

Respond ONLY with valid JSON.`;

  try {
    const response = await callLLM({
      text: planningPrompt,
      contextDocs: [],
      tools: {},
      sessionId: null
    });

    // Try to extract JSON from response
    const jsonMatch = response.message.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const plan = JSON.parse(jsonMatch[0]);
      return plan;
    }

    // Fallback: infer actions from query
    return inferActionsFromQuery(text);

  } catch (error) {
    logger.warn('Agentic LLM: Planning failed, using inference:', error.message);
    return inferActionsFromQuery(text);
  }
}

/**
 * Infer actions from query keywords (fallback)
 */
function inferActionsFromQuery(text) {
  const textLower = text.toLowerCase();
  const actions = [];
  let reasoning = '';

  // Check what kind of query this is
  const isSearchQuery = /(?:find|search|show|list|what|which|get)/i.test(text);
  const isCountQuery = /(?:how many|count|number of)/i.test(text);
  const isExplainQuery = /(?:explain|what is|describe|tell me about)/i.test(text);

  if (isExplainQuery) {
    reasoning = 'User wants information about a concept or table';
    // Extract potential table name
    const words = text.split(/\s+/);
    for (const word of words) {
      if (word.length > 3 && !isCommonWord(word)) {
        actions.push({
          tool: 'schemaSearch',
          args: { text: word }
        });
        break;
      }
    }
  } else if (isSearchQuery || isCountQuery) {
    reasoning = 'User wants to query data from the database';
    
    logger.debug('Agentic LLM: Creating actions for search query, text:', text, 'type:', typeof text);
    
    // First, search for relevant tables
    actions.push({
      tool: 'schemaSearch',
      args: { text: String(text) }
    });
    
    // Then execute a query
    // We'll need to generate SQL based on schema search results
    actions.push({
      tool: 'planSQL',
      args: { text: String(text) }
    });
    
    actions.push({
      tool: 'executeSQL',
      args: { sql: 'PLACEHOLDER' } // Will be filled after planSQL
    });
  } else {
    reasoning = 'General query, will search schema';
    actions.push({
      tool: 'schemaSearch',
      args: { text: text }
    });
  }

  return { reasoning, actions };
}

/**
 * Step 2: Execute tools
 */
async function executeTools(actions, tools) {
  const results = [];
  let lastSQLPlan = null;

  for (const action of actions) {
    try {
      logger.debug(`Executing tool: ${action.tool}`);
      
      // Handle placeholder SQL from planSQL
      if (action.tool === 'executeSQL' && action.args.sql === 'PLACEHOLDER') {
        if (lastSQLPlan) {
          action.args.sql = lastSQLPlan.sql;
          action.args.binds = lastSQLPlan.binds || [];
        } else {
          logger.warn('No SQL plan available for executeSQL');
          continue;
        }
      }

      const toolFn = tools[action.tool];
      if (!toolFn) {
        logger.warn(`Tool not found: ${action.tool}`);
        results.push({
          tool: action.tool,
          args: action.args,
          result: { error: 'Tool not found' },
          success: false
        });
        continue;
      }

      const result = await toolFn(action.args);
      
      // Save SQL plan for later use
      if (action.tool === 'planSQL') {
        lastSQLPlan = result;
      }

      results.push({
        tool: action.tool,
        args: action.args,
        result: result,
        success: true
      });

      logger.debug(`Tool ${action.tool} completed successfully`);

    } catch (error) {
      logger.error(`Tool ${action.tool} failed:`, error);
      results.push({
        tool: action.tool,
        args: action.args,
        result: { error: error.message },
        success: false
      });
    }
  }

  return results;
}

/**
 * Step 3: Synthesize final response
 */
async function synthesizeResponse(userQuery, plan, toolResults, contextDocs) {
  const synthesisPrompt = buildSynthesisPrompt(userQuery, plan, toolResults, contextDocs);

  try {
    const response = await callLLM({
      text: synthesisPrompt,
      contextDocs: [],
      tools: {},
      sessionId: null
    });

    return {
      message: response.message,
      reasoning: plan.reasoning
    };

  } catch (error) {
    logger.error('Agentic LLM: Synthesis failed:', error);
    
    // Fallback: create response from tool results
    return {
      message: createFallbackResponse(userQuery, toolResults),
      reasoning: plan.reasoning
    };
  }
}

/**
 * Build synthesis prompt
 */
function buildSynthesisPrompt(userQuery, plan, toolResults, contextDocs) {
  let prompt = `You are Query Concierge. The user asked: "${userQuery}"

Your reasoning was: ${plan.reasoning}

Tool Results:
`;

  toolResults.forEach((result, index) => {
    prompt += `\n${index + 1}. ${result.tool}:`;
    if (result.success) {
      if (result.tool === 'schemaSearch') {
        prompt += `\n   Found ${result.result.tables?.length || 0} tables, ${result.result.columns?.length || 0} columns`;
        if (result.result.tables && result.result.tables.length > 0) {
          prompt += `\n   Tables: ${result.result.tables.slice(0, 3).map(t => t.table_name).join(', ')}`;
        }
      } else if (result.tool === 'executeSQL') {
        prompt += `\n   Returned ${result.result.rowCount || 0} rows`;
        if (result.result.rows && result.result.rows.length > 0) {
          prompt += `\n   Sample data: ${JSON.stringify(result.result.rows.slice(0, 2))}`;
        }
      } else if (result.tool === 'planSQL') {
        prompt += `\n   SQL: ${result.result.sql}`;
      } else {
        prompt += `\n   Result: ${JSON.stringify(result.result).substring(0, 200)}`;
      }
    } else {
      prompt += `\n   Error: ${result.result.error}`;
    }
  });

  prompt += `\n\nNow provide a natural, conversational response to the user. Be direct, use hotel terminology, and keep it brief (2-3 sentences for simple queries).

Rules:
- Start with the answer, not "Based on..."
- Use "guests" not "rows in NAME table"
- Be conversational and helpful
- If query succeeded, present the data naturally
- If query failed, explain why and suggest alternatives

Your response:`;

  return prompt;
}

/**
 * Create fallback response from tool results
 */
function createFallbackResponse(userQuery, toolResults) {
  const executeResult = toolResults.find(tr => tr.tool === 'executeSQL');
  
  if (executeResult && executeResult.success) {
    const rowCount = executeResult.result.rowCount || 0;
    if (rowCount > 0) {
      return `I found ${rowCount} results for your query. The data has been retrieved successfully.`;
    } else {
      return `No results found for your query. Try adjusting your search criteria.`;
    }
  }

  const schemaResult = toolResults.find(tr => tr.tool === 'schemaSearch');
  if (schemaResult && schemaResult.success) {
    const tableCount = schemaResult.result.tables?.length || 0;
    if (tableCount > 0) {
      return `I found ${tableCount} relevant tables in the database.`;
    }
  }

  return `I processed your query but encountered some issues. Please try rephrasing your question.`;
}

/**
 * Extract entities from tool results for session memory
 */
function extractEntitiesFromResults(toolResults) {
  const entities = {
    tables: [],
    columns: []
  };

  for (const result of toolResults) {
    if (result.success) {
      if (result.tool === 'schemaSearch') {
        if (result.result.tables) {
          entities.tables.push(...result.result.tables.map(t => t.id));
        }
        if (result.result.columns) {
          entities.columns.push(...result.result.columns.map(c => c.id));
        }
      }
      
      if (result.tool === 'getTableInfo' && result.result.table) {
        entities.tables.push(result.result.table.id);
      }
      
      if (result.tool === 'getColumnInfo' && result.result.column) {
        entities.columns.push(result.result.column.id);
      }
    }
  }

  return entities;
}

/**
 * Check if word is common
 */
function isCommonWord(word) {
  const commonWords = ['the', 'and', 'or', 'show', 'find', 'get', 'list', 'what', 'how', 'when', 'where', 'which', 'who', 'is', 'are', 'was', 'were', 'have', 'has', 'do', 'does', 'did', 'can', 'could', 'would', 'should', 'will', 'me', 'my', 'all', 'some', 'any', 'today', 'tomorrow', 'yesterday'];
  return commonWords.includes(word.toLowerCase());
}

export default {
  processAgenticQuery
};
