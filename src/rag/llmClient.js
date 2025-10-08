import fetch from 'node-fetch';
import { cfg } from '../config/index.js';
import { getOperationalContext } from './retrieval.js';
import { logger } from '../server/app.js';

/**
 * LLM Client for communicating with various LLM providers
 * Supports Ollama, OpenAI, Azure, and other compatible APIs
 */

/**
 * Call LLM with context and tools
 */
export async function callLLM({ text, contextDocs = [], tools = {}, sessionId = null }) {
  try {
    logger.debug('LLM Client: callLLM called with text:', text.substring(0, 100) + '...');
    
    const prompt = buildPrompt(text, contextDocs, tools);
    
    let response;
    switch (cfg.llm.provider) {
      case 'ollama':
        response = await callOllama(prompt);
        break;
      case 'openai':
        response = await callOpenAI(prompt);
        break;
      case 'azure':
        response = await callAzure(prompt);
        break;
      default:
        throw new Error(`Unsupported LLM provider: ${cfg.llm.provider}`);
    }
    
    return handleLLMResponse(response, tools, sessionId);
    
  } catch (error) {
    logger.error('LLM Client: callLLM error:', error);
    throw new Error(`LLM call failed: ${error.message}`);
  }
}

/**
 * Build system prompt with context and tool definitions
 */
function buildPrompt(text, contextDocs, tools) {
  const systemPrompt = `You are Query Concierge, an expert assistant for the OPERA hotel management system database. You help users explore and query their database using natural language.

## Your Capabilities:
1. **Schema Search**: Find tables and columns based on user queries
2. **SQL Generation**: Convert natural language to Oracle SQL
3. **Query Execution**: Execute read-only queries and return results
4. **Data Analysis**: Help interpret query results and provide insights

## Available Tools:
${Object.keys(tools).map(toolName => `- ${toolName}: ${getToolDescription(toolName)}`).join('\n')}

## Context from Database Schema (Prioritized by Operational Importance):
${contextDocs.map((doc, index) => {
  const priority = doc.priority === 'operational' ? '⭐ OPERATIONAL' : '📋 Standard';
  const title = doc.title || 'Unknown Table';
  const body = doc.body || '';
  return `### ${index + 1}. ${priority} - ${title}\n${body.substring(0, 500)}...`;
}).join('\n\n')}

## Guidelines:
- Always use tools to interact with the database
- **Prioritize operational tables** (marked with ⭐) when relevant to hotel operations
- Pay special attention to **table comments and column descriptions** for business context
- Consider **table priority levels** (🔴 Critical, 🟡 High, ⚪ Normal) when making recommendations
- Focus on **hotel operations** (reservations, guests, rooms, payments) when relevant
- Use schema information to understand **business relationships and data flow**
- Provide clear, helpful explanations with operational context
- If a query returns no results, suggest alternatives
- Explain SQL queries in plain language
- Be concise but thorough
- Only execute read-only queries (SELECT statements)

## Response Format:
When you use tools, format your response as:
1. Explain what you're doing
2. Show the tool results
3. Provide analysis and insights
4. Suggest next steps if appropriate`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: text }
  ];

  return messages;
}

/**
 * Get tool description for prompt
 */
function getToolDescription(toolName) {
  const descriptions = {
    schemaSearch: 'Search for tables and columns in the database schema',
    planSQL: 'Convert natural language to SQL query plan',
    executeSQL: 'Execute read-only SQL queries',
    getTableInfo: 'Get detailed information about a specific table',
    getColumnInfo: 'Get detailed information about a specific column',
    searchRelationships: 'Find relationships between tables and columns',
    getLearningInsights: 'Get insights from query history and learning data',
    validateQueryResult: 'Validate query results and provide feedback'
  };
  
  return descriptions[toolName] || 'Database operation tool';
}

/**
 * Call Ollama LLM
 */
async function callOllama(messages) {
  const response = await fetch(`${cfg.llm.host}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: cfg.llm.model,
      messages,
      stream: false,
      options: {
        temperature: cfg.llm.temperature,
        num_predict: cfg.llm.maxTokens
      }
    }),
    timeout: cfg.llm.timeout
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Call OpenAI LLM
 */
async function callOpenAI(messages) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${cfg.llm.apiKey}`
    },
    body: JSON.stringify({
      model: cfg.llm.model,
      messages,
      temperature: cfg.llm.temperature,
      max_tokens: cfg.llm.maxTokens
    }),
    timeout: cfg.llm.timeout
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Call Azure OpenAI LLM
 */
async function callAzure(messages) {
  const endpoint = cfg.llm.host; // Azure endpoint
  const response = await fetch(`${endpoint}/openai/deployments/${cfg.llm.model}/chat/completions?api-version=2023-12-01-preview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': cfg.llm.apiKey
    },
    body: JSON.stringify({
      messages,
      temperature: cfg.llm.temperature,
      max_tokens: cfg.llm.maxTokens
    }),
    timeout: cfg.llm.timeout
  });

  if (!response.ok) {
    throw new Error(`Azure OpenAI API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Handle LLM response and parse tool calls
 */
async function handleLLMResponse(response, tools, sessionId) {
  try {
    let message;
    
    // Extract message content based on provider
    if (cfg.llm.provider === 'ollama') {
      message = response.message;
    } else {
      message = response.choices[0].message;
    }
    
    const content = message.content || '';
    
    // Parse tool calls from response
    const toolCalls = parseToolCalls(content);
    
    let toolResults = [];
    let finalResponse = content;
    
    // Execute tool calls
    if (toolCalls.length > 0) {
      logger.debug('LLM Client: Executing tool calls:', toolCalls);
      
      for (const toolCall of toolCalls) {
        try {
          const toolName = toolCall.name;
          const toolArgs = toolCall.args || {};
          
          if (tools[toolName]) {
            logger.debug(`LLM Client: Calling tool ${toolName} with args:`, toolArgs);
            const result = await tools[toolName](toolArgs);
            
            toolResults.push({
              tool: toolName,
              args: toolArgs,
              result: result,
              success: true
            });
          } else {
            logger.warn(`LLM Client: Unknown tool: ${toolName}`);
            toolResults.push({
              tool: toolName,
              args: toolArgs,
              result: { error: `Unknown tool: ${toolName}` },
              success: false
            });
          }
        } catch (error) {
          logger.error(`LLM Client: Tool execution error:`, error);
          toolResults.push({
            tool: toolCall.name,
            args: toolCall.args,
            result: { error: error.message },
            success: false
          });
        }
      }
      
      // If tools were called, generate a final response incorporating results
      if (toolResults.length > 0) {
        finalResponse = await generateFinalResponse(content, toolResults, tools);
      }
    }
    
    return {
      message: finalResponse,
      toolCalls,
      toolResults,
      sessionId,
      timestamp: new Date().toISOString(),
      provider: cfg.llm.provider,
      model: cfg.llm.model
    };
    
  } catch (error) {
    logger.error('LLM Client: Response handling error:', error);
    throw new Error(`Response processing failed: ${error.message}`);
  }
}

/**
 * Parse tool calls from LLM response
 * This is a simple parser - in production you might want more sophisticated parsing
 */
function parseToolCalls(content) {
  const toolCalls = [];
  
  // Look for tool call patterns in the content
  // Format: <tool_call name="toolName" args='{"param": "value"}' />
  const toolCallRegex = /<tool_call\s+name="([^"]+)"(?:\s+args='([^']+)')?\s*\/>/g;
  
  let match;
  while ((match = toolCallRegex.exec(content)) !== null) {
    const toolName = match[1];
    let args = {};
    
    if (match[2]) {
      try {
        args = JSON.parse(match[2]);
      } catch (error) {
        logger.warn(`LLM Client: Failed to parse tool args: ${match[2]}`);
      }
    }
    
    toolCalls.push({
      name: toolName,
      args: args
    });
  }
  
  // Also look for simpler patterns like: TOOL: toolName(args)
  const simpleToolRegex = /TOOL:\s*(\w+)\s*\(([^)]*)\)/g;
  
  while ((match = simpleToolRegex.exec(content)) !== null) {
    const toolName = match[1];
    const argsString = match[2].trim();
    let args = {};
    
    if (argsString) {
      // Try to parse as JSON, or as key=value pairs
      try {
        args = JSON.parse(`{${argsString}}`);
      } catch {
        // Parse as key=value pairs
        const pairs = argsString.split(',').map(pair => pair.trim());
        for (const pair of pairs) {
          const [key, value] = pair.split('=').map(s => s.trim());
          if (key && value) {
            args[key] = value.replace(/['"]/g, ''); // Remove quotes
          }
        }
      }
    }
    
    toolCalls.push({
      name: toolName,
      args: args
    });
  }
  
  return toolCalls;
}

/**
 * Generate final response incorporating tool results
 */
async function generateFinalResponse(originalResponse, toolResults, tools) {
  // For now, just return the original response with tool results appended
  // In a more sophisticated implementation, you might call the LLM again with tool results
  
  let finalResponse = originalResponse;
  
  if (toolResults.length > 0) {
    finalResponse += '\n\n## Tool Results:\n';
    
    for (const toolResult of toolResults) {
      finalResponse += `\n### ${toolResult.tool}\n`;
      
      if (toolResult.success) {
        finalResponse += `✅ Success: ${JSON.stringify(toolResult.result, null, 2)}\n`;
      } else {
        finalResponse += `❌ Error: ${JSON.stringify(toolResult.result, null, 2)}\n`;
      }
    }
  }
  
  return finalResponse;
}

/**
 * Embed text using the configured embedding model
 */
export async function embedText(text) {
  try {
    let response;
    
    switch (cfg.llm.provider) {
      case 'ollama':
        response = await fetch(`${cfg.llm.host}/api/embeddings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: cfg.llm.embedModel,
            input: text
          })
        });
        break;
        
      case 'openai':
        response = await fetch('https://api.openai.com/v1/embeddings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cfg.llm.apiKey}`
          },
          body: JSON.stringify({
            model: cfg.llm.embedModel,
            input: text
          })
        });
        break;
        
      default:
        throw new Error(`Embedding not supported for provider: ${cfg.llm.provider}`);
    }
    
    if (!response.ok) {
      throw new Error(`Embedding API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Extract embedding based on provider
    if (cfg.llm.provider === 'ollama') {
      return data.embedding;
    } else {
      return data.data[0].embedding;
    }
    
  } catch (error) {
    logger.error('LLM Client: Embedding error:', error);
    throw new Error(`Text embedding failed: ${error.message}`);
  }
}

/**
 * Check if LLM is available and configured
 */
export async function checkLLMAvailability() {
  try {
    // Try a simple health check based on provider
    switch (cfg.llm.provider) {
      case 'ollama':
        const response = await fetch(`${cfg.llm.host}/api/tags`, { timeout: 5000 });
        return response.ok;
        
      case 'openai':
      case 'azure':
        // For API providers, we assume they're available if configured
        return !!(cfg.llm.apiKey && cfg.llm.host);
        
      default:
        return false;
    }
  } catch (error) {
    logger.warn('LLM Client: Availability check failed:', error.message);
    return false;
  }
}
