import express from 'express';
import { cfg } from '../../config/index.js';
import { callLLM, checkLLMAvailability } from '../../rag/llmClient.js';
import { processAgenticQuery } from '../../rag/agenticLLM.js';
import { getContextChunks, getOperationalContext } from '../../rag/retrievalStructured.js';
import { 
  schemaSearch, 
  planSQL, 
  executeSQL, 
  getTableInfo, 
  getColumnInfo, 
  searchRelationships, 
  getLearningInsights, 
  validateQueryResult 
} from '../tools/index.js';
import { logChat } from '../../learn/learningRepo.js';
import { assessResponseQuality } from '../../learn/responseQuality.js';
import { learnFromSuccessfulQuery } from '../../learn/businessTerms.js';
import { chatSessions } from '../../orm/chatSessions.js';
import { checkAndSummarizeIfNeeded, getSessionContextWithSummary, buildContextForPrompt } from '../../learn/contextSummarization.js';
import { models } from '../../orm/models.js';
import { logger } from '../app.js';

const router = express.Router();

/**
 * LLM Chat Route - Main endpoint for LLM-powered database interactions
 * This route orchestrates RAG retrieval, tool calling, and response generation
 */
router.post('/chat-llm', async (req, res) => {
  const text = String(req.body.text || '').trim();
  let sessionId = req.body.sessionId || null;
  
  if (!text) {
    return res.status(400).json({ error: 'text is required' });
  }

  try {
    // Create new session if none provided
    if (!sessionId) {
      const newSession = await chatSessions.createSession();
      sessionId = newSession.id;
      logger.info('LLM Chat: Created new session:', sessionId);
    }

    logger.info('LLM Chat: Processing request:', { text: text.substring(0, 100), sessionId });
    
    // Check if summarization is needed for this session
    const summarizationResult = await checkAndSummarizeIfNeeded(sessionId);
    if (summarizationResult) {
      logger.info('LLM Chat: Context summarized:', {
        sessionId,
        summarizedCount: summarizationResult.summarizedCount,
        keptCount: summarizationResult.keptCount
      });
    }

    // Get session context (includes summary if available)
    const sessionContext = await getSessionContextWithSummary(sessionId);
    const conversationContext = sessionContext ? buildContextForPrompt(sessionContext) : '';
    
    // Check LLM availability
    const llmAvailable = await checkLLMAvailability();
    if (!llmAvailable) {
      logger.warn('LLM Chat: LLM not available, falling back to basic response');
      return res.status(503).json({ 
        error: 'LLM service not available',
        fallback: 'Please use /api/ask for basic database queries'
      });
    }

    // Get context chunks if RAG is enabled with operational prioritization
    const contextDocs = cfg.rag.enabled ? await getOperationalContext(text) : [];
    
    // Add conversation context to context docs
    if (conversationContext) {
      contextDocs.unshift({
        title: 'Conversation History',
        body: conversationContext,
        score: 1.0,
        source: 'session',
        priority: 'high'
      });
    }
    
    logger.debug('LLM Chat: Retrieved context docs:', contextDocs.length);

    // Prepare available tools
    const tools = {
      schemaSearch,
      planSQL,
      executeSQL,
      getTableInfo,
      getColumnInfo,
      searchRelationships,
      getLearningInsights,
      validateQueryResult
    };

    // Use agentic approach for better tool usage
    const llmResponse = await processAgenticQuery({
      text,
      contextDocs,
      tools,
      sessionId
    });

    logger.debug('LLM Chat: LLM response received:', {
      hasMessage: !!llmResponse.message,
      toolCalls: llmResponse.toolCalls?.length || 0,
      toolResults: llmResponse.toolResults?.length || 0
    });

    // Extract SQL and execution details from tool results
    let sql = null;
    let rows = null;
    let rowCount = 0;
    let oracleMs = null;
    let intent = null;

    if (llmResponse.toolResults) {
      for (const toolResult of llmResponse.toolResults) {
        if (toolResult.tool === 'planSQL' && toolResult.success) {
          sql = toolResult.result.sql;
          intent = toolResult.result.intent;
        }
        
        if (toolResult.tool === 'executeSQL' && toolResult.success) {
          rows = toolResult.result.rows;
          rowCount = toolResult.result.rowCount;
          // Estimate execution time (in real implementation, capture actual time)
          oracleMs = 100; // Placeholder
        }
      }
    }

    // Log the interaction with session
    const chatLogId = await models.ChatLogs.create({
      session_id: sessionId,
      ts: new Date(),
      user_text: text,
      message_role: 'user',
      message_content: text,
      intent: intent || 'run_select',
      ast_json: sql ? JSON.stringify({ sql, intent }) : null,
      sql_preview: sql,
      oracle_ms: oracleMs,
      row_count: rowCount,
      tool_calls: llmResponse.toolCalls ? JSON.stringify(llmResponse.toolCalls) : null
    });

    // Log assistant response
    await models.ChatLogs.create({
      session_id: sessionId,
      ts: new Date(),
      user_text: text, // Keep for compatibility
      message_role: 'assistant',
      message_content: llmResponse.message,
      intent: intent || 'run_select',
      ast_json: sql ? JSON.stringify({ sql, intent }) : null,
      sql_preview: sql,
      oracle_ms: oracleMs,
      row_count: rowCount,
      tool_calls: llmResponse.toolCalls ? JSON.stringify(llmResponse.toolCalls) : null
    });

    // Assess response quality automatically
    const qualityMetrics = await assessResponseQuality({
      queryId: chatLogId,
      userQuery: text,
      llmResponse: llmResponse.message,
      toolResults: llmResponse.toolResults || [],
      executionTime: oracleMs || 0,
      sessionId
    });

    // Update session with new message and quality score
    await chatSessions.updateSession(sessionId, text, {
      tables: Array.from(new Set(llmResponse.toolResults
        ?.filter(tr => tr.tool === 'schemaSearch' && tr.success)
        .flatMap(tr => tr.result.tables?.map(t => t.id) || []) || [])),
      columns: Array.from(new Set(llmResponse.toolResults
        ?.filter(tr => tr.tool === 'schemaSearch' && tr.success)
        .flatMap(tr => tr.result.columns?.map(c => c.id) || []) || [])),
      qualityScore: qualityMetrics?.overallScore
    });

    // Learn business terminology from successful responses
    if (qualityMetrics && qualityMetrics.overallScore >= 0.7) {
      // Run learning in background (don't wait)
      learnFromSuccessfulQuery({
        userQuery: text,
        llmResponse: llmResponse.message,
        toolResults: llmResponse.toolResults || [],
        qualityScore: qualityMetrics.overallScore
      }).catch(err => logger.error('Error in business term learning:', err));
    }

    // Prepare response
    const response = {
      chatLogId,
      message: llmResponse.message,
      sql,
      rows: rows || null,
      rowCount,
      oracleMs,
      intent,
      toolCalls: llmResponse.toolCalls || [],
      toolResults: llmResponse.toolResults?.map(tr => ({
        tool: tr.tool,
        success: tr.success,
        result: tr.success ? tr.result : { error: tr.result.error }
      })) || [],
      sessionId: llmResponse.sessionId,
      timestamp: llmResponse.timestamp,
      provider: llmResponse.provider,
      model: llmResponse.model,
      contextDocs: contextDocs.length,
      qualityScore: qualityMetrics?.overallScore
    };

    logger.info('LLM Chat: Response prepared:', {
      chatLogId,
      hasSql: !!sql,
      rowCount,
      toolCalls: llmResponse.toolCalls?.length || 0,
      qualityScore: qualityMetrics?.overallScore?.toFixed(2)
    });

    res.json(response);

  } catch (error) {
    logger.error('LLM Chat: Error processing request:', error);
    res.status(500).json({ 
      error: 'LLM chat failed', 
      details: error.message,
      fallback: 'Please try /api/ask for basic database queries'
    });
  }
});

/**
 * Health check endpoint for LLM service
 */
router.get('/chat-llm/health', async (req, res) => {
  try {
    const llmAvailable = await checkLLMAvailability();
    const ragEnabled = cfg.rag.enabled;
    
    res.json({
      status: llmAvailable ? 'healthy' : 'unavailable',
      llm: {
        provider: cfg.llm.provider,
        model: cfg.llm.model,
        available: llmAvailable
      },
      rag: {
        enabled: ragEnabled,
        provider: cfg.rag.provider,
        corpusDir: cfg.rag.corpusDir
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('LLM Chat: Health check error:', error);
    res.status(500).json({ 
      error: 'Health check failed', 
      details: error.message 
    });
  }
});

/**
 * Get available tools information
 */
router.get('/chat-llm/tools', (req, res) => {
  const tools = {
    schemaSearch: {
      description: 'Search for tables and columns in the database schema',
      parameters: {
        table: 'Table name to search for',
        column: 'Column name to search for',
        text: 'General search text'
      }
    },
    planSQL: {
      description: 'Convert natural language to SQL query plan',
      parameters: {
        text: 'Natural language query description'
      }
    },
    executeSQL: {
      description: 'Execute read-only SQL queries',
      parameters: {
        sql: 'SQL query to execute',
        binds: 'Query parameters (optional)'
      }
    },
    getTableInfo: {
      description: 'Get detailed information about a specific table',
      parameters: {
        tableId: 'Full table identifier (schema.table)'
      }
    },
    getColumnInfo: {
      description: 'Get detailed information about a specific column',
      parameters: {
        columnId: 'Full column identifier (schema.table.column)'
      }
    },
    searchRelationships: {
      description: 'Find relationships between tables and columns',
      parameters: {
        leftTable: 'Left table identifier',
        rightTable: 'Right table identifier',
        leftColumn: 'Left column name',
        rightColumn: 'Right column name'
      }
    },
    getLearningInsights: {
      description: 'Get insights from query history and learning data',
      parameters: {
        days: 'Number of days to look back (default: 7)'
      }
    },
    validateQueryResult: {
      description: 'Validate query results and provide feedback',
      parameters: {
        intent: 'Query intent',
        sql: 'SQL query',
        rowCount: 'Number of rows returned',
        executionTime: 'Query execution time in ms'
      }
    }
  };

  res.json({
    tools,
    timestamp: new Date().toISOString()
  });
});

/**
 * Stream endpoint for real-time LLM responses (optional)
 */
router.post('/chat-llm/stream', async (req, res) => {
  const text = String(req.body.text || '').trim();
  const sessionId = req.body.sessionId || null;
  
  if (!text) {
    return res.status(400).json({ error: 'text is required' });
  }

  try {
    // Set up SSE headers
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    });

    // Send initial status
    res.write(`data: ${JSON.stringify({ type: 'status', message: 'Processing...' })}\n\n`);

    // Get context and tools (same as regular endpoint)
    const contextDocs = cfg.rag.enabled ? await getContextChunks(text) : [];
    const tools = {
      schemaSearch,
      planSQL,
      executeSQL,
      getTableInfo,
      getColumnInfo,
      searchRelationships,
      getLearningInsights,
      validateQueryResult
    };

    // Send context info
    res.write(`data: ${JSON.stringify({ 
      type: 'context', 
      contextDocs: contextDocs.length 
    })}\n\n`);

    // Call LLM
    const llmResponse = await callLLM({
      text,
      contextDocs,
      tools,
      sessionId
    });

    // Send tool call results as they happen
    if (llmResponse.toolCalls && llmResponse.toolCalls.length > 0) {
      res.write(`data: ${JSON.stringify({ 
        type: 'tool_calls', 
        toolCalls: llmResponse.toolCalls 
      })}\n\n`);
    }

    // Send final response
    res.write(`data: ${JSON.stringify({ 
      type: 'response', 
      message: llmResponse.message,
      toolResults: llmResponse.toolResults
    })}\n\n`);

    // End stream
    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();

  } catch (error) {
    logger.error('LLM Chat Stream: Error:', error);
    res.write(`data: ${JSON.stringify({ 
      type: 'error', 
      error: error.message 
    })}\n\n`);
    res.end();
  }
});

export default router;
