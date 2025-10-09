import { callLLM } from '../rag/llmClient.js';
import { chatSessions } from '../orm/chatSessions.js';
import { models } from '../orm/models.js';
import { logger } from '../server/app.js';

/**
 * Context Summarization System
 * 
 * Automatically summarizes conversation history when it gets too long
 * to keep context manageable while preserving important information
 */

// Configuration
const MAX_MESSAGES_BEFORE_SUMMARY = 20;  // Summarize after 20 messages
const KEEP_RECENT_MESSAGES = 5;          // Keep last 5 messages unsummarized
const MAX_SUMMARY_LENGTH = 1000;         // Max characters in summary

/**
 * Check if session needs summarization
 */
export async function checkAndSummarizeIfNeeded(sessionId) {
  try {
    const session = await chatSessions.getSessionById(sessionId);
    
    if (!session) {
      logger.warn(`Session not found for summarization: ${sessionId}`);
      return null;
    }

    // Check if summarization is needed
    if (session.message_count < MAX_MESSAGES_BEFORE_SUMMARY) {
      logger.debug(`Session ${sessionId}: ${session.message_count} messages, no summarization needed yet`);
      return null;
    }

    logger.info(`Session ${sessionId}: ${session.message_count} messages, starting summarization...`);

    // Get all messages for this session
    const messages = await chatSessions.getSessionMessages(sessionId);

    // Split into messages to summarize and messages to keep
    const messagesToSummarize = messages.slice(0, -KEEP_RECENT_MESSAGES);
    const messagesToKeep = messages.slice(-KEEP_RECENT_MESSAGES);

    if (messagesToSummarize.length === 0) {
      logger.debug('No messages to summarize');
      return null;
    }

    // Generate summary
    const summary = await generateConversationSummary(messagesToSummarize, session);

    // Store summary
    await storeSummary(sessionId, summary, messagesToSummarize.length);

    // Archive old messages (soft delete or mark as summarized)
    await archiveMessages(messagesToSummarize.map(m => m.id));

    logger.info(`Session ${sessionId}: Summarized ${messagesToSummarize.length} messages`);

    return {
      sessionId,
      summarizedCount: messagesToSummarize.length,
      keptCount: messagesToKeep.length,
      summary: summary.text,
      summaryLength: summary.text.length
    };

  } catch (error) {
    logger.error('Error in context summarization:', error);
    return null;
  }
}

/**
 * Generate conversation summary using LLM
 */
async function generateConversationSummary(messages, session) {
  try {
    // Build conversation text
    const conversationText = messages.map(msg => {
      const role = msg.message_role === 'user' ? 'User' : 'Assistant';
      const content = msg.message_content || msg.user_text;
      return `${role}: ${content}`;
    }).join('\n\n');

    // Create summarization prompt
    const prompt = `Summarize the following conversation between a user and an AI assistant about an OPERA hotel database. 

Focus on:
1. What tables/data the user was interested in
2. What queries were performed
3. Key findings or results
4. Important context for future questions

Keep the summary concise (max ${MAX_SUMMARY_LENGTH} characters) but capture all essential information.

Conversation:
${conversationText}

Summary:`;

    // Call LLM for summarization
    const response = await callLLM({
      text: prompt,
      contextDocs: [],
      tools: {},
      sessionId: null
    });

    const summaryText = response.message.trim();

    // Extract key entities mentioned in summary
    const entities = extractEntitiesFromSummary(summaryText, messages);

    return {
      text: summaryText.substring(0, MAX_SUMMARY_LENGTH),
      entities,
      messageCount: messages.length,
      timeRange: {
        start: messages[0]?.ts,
        end: messages[messages.length - 1]?.ts
      }
    };

  } catch (error) {
    logger.error('Error generating summary:', error);
    
    // Fallback: create basic summary without LLM
    return createFallbackSummary(messages);
  }
}

/**
 * Create fallback summary without LLM
 */
function createFallbackSummary(messages) {
  const userMessages = messages.filter(m => m.message_role === 'user');
  const topics = new Set();
  const tables = new Set();

  // Extract topics and tables
  userMessages.forEach(msg => {
    const text = msg.message_content || msg.user_text;
    
    // Extract potential table names (uppercase words)
    const tableMatches = text.match(/\b[A-Z_]{3,}\b/g);
    if (tableMatches) {
      tableMatches.forEach(t => tables.add(t));
    }

    // Extract key words
    const words = text.toLowerCase().split(/\s+/);
    const keywords = ['reservation', 'guest', 'room', 'payment', 'folio', 'housekeeping'];
    words.forEach(word => {
      if (keywords.includes(word)) {
        topics.add(word);
      }
    });
  });

  const summaryParts = [];
  
  if (topics.size > 0) {
    summaryParts.push(`Discussed: ${Array.from(topics).join(', ')}`);
  }
  
  if (tables.size > 0) {
    summaryParts.push(`Tables: ${Array.from(tables).slice(0, 5).join(', ')}`);
  }
  
  summaryParts.push(`${messages.length} messages exchanged`);

  return {
    text: summaryParts.join('. '),
    entities: {
      tables: Array.from(tables),
      topics: Array.from(topics)
    },
    messageCount: messages.length,
    timeRange: {
      start: messages[0]?.ts,
      end: messages[messages.length - 1]?.ts
    }
  };
}

/**
 * Extract entities from summary text
 */
function extractEntitiesFromSummary(summaryText, messages) {
  const entities = {
    tables: new Set(),
    columns: new Set(),
    concepts: new Set()
  };

  // Extract from summary
  const tablePattern = /\b[A-Z_]{3,}\b/g;
  const tableMatches = summaryText.match(tablePattern);
  if (tableMatches) {
    tableMatches.forEach(t => entities.tables.add(t));
  }

  // Extract from original messages
  messages.forEach(msg => {
    if (msg.sql_preview) {
      const sqlTables = msg.sql_preview.match(/FROM\s+([A-Z_]+)/gi);
      if (sqlTables) {
        sqlTables.forEach(t => {
          const tableName = t.replace(/FROM\s+/i, '');
          entities.tables.add(tableName);
        });
      }
    }

    // Extract tool calls if available
    if (msg.tool_calls) {
      try {
        const tools = typeof msg.tool_calls === 'string' 
          ? JSON.parse(msg.tool_calls) 
          : msg.tool_calls;
        
        if (Array.isArray(tools)) {
          tools.forEach(tool => entities.concepts.add(tool));
        }
      } catch (error) {
        // Ignore parsing errors
      }
    }
  });

  return {
    tables: Array.from(entities.tables),
    columns: Array.from(entities.columns),
    concepts: Array.from(entities.concepts)
  };
}

/**
 * Store summary in database
 */
async function storeSummary(sessionId, summary, summarizedMessageCount) {
  try {
    // Update session with summary
    const contextSummary = {
      summary: summary.text,
      entities: summary.entities,
      summarizedMessages: summarizedMessageCount,
      summarizedAt: new Date().toISOString(),
      timeRange: summary.timeRange
    };

    await chatSessions.update(
      { 
        context_summary: JSON.stringify(contextSummary)
      },
      { id: sessionId }
    );

    logger.info(`Stored summary for session ${sessionId}`);

  } catch (error) {
    logger.error('Error storing summary:', error);
  }
}

/**
 * Archive old messages (mark as summarized)
 */
async function archiveMessages(messageIds) {
  try {
    // Add a flag to indicate messages are summarized
    // We don't delete them, just mark them
    for (const messageId of messageIds) {
      await models.ChatLogs.orm.query(`
        UPDATE chat_logs 
        SET ast_json = jsonb_set(
          COALESCE(ast_json, '{}'::jsonb), 
          '{summarized}', 
          'true'::jsonb
        )
        WHERE id = $1
      `, [messageId]);
    }

    logger.debug(`Archived ${messageIds.length} messages`);

  } catch (error) {
    logger.warn('Error archiving messages (may not be critical):', error.message);
  }
}

/**
 * Get session context including summary
 */
export async function getSessionContextWithSummary(sessionId) {
  try {
    const session = await chatSessions.getSessionById(sessionId);
    
    if (!session) {
      return null;
    }

    // Parse context summary
    let contextSummary = null;
    if (session.context_summary) {
      try {
        contextSummary = typeof session.context_summary === 'string'
          ? JSON.parse(session.context_summary)
          : session.context_summary;
      } catch (error) {
        logger.warn('Error parsing context summary:', error);
      }
    }

    // Get recent messages (not summarized)
    const messages = await chatSessions.getSessionMessages(sessionId);
    const recentMessages = messages.slice(-KEEP_RECENT_MESSAGES);

    return {
      sessionId: session.id,
      title: session.title,
      summary: contextSummary?.summary || null,
      summarizedCount: contextSummary?.summarizedMessages || 0,
      entities: contextSummary?.entities || { tables: [], columns: [], concepts: [] },
      recentMessages: recentMessages.map(m => ({
        role: m.message_role,
        content: m.message_content || m.user_text,
        timestamp: m.ts
      })),
      totalMessages: session.message_count
    };

  } catch (error) {
    logger.error('Error getting session context:', error);
    return null;
  }
}

/**
 * Build context for LLM prompt (includes summary)
 */
export function buildContextForPrompt(sessionContext) {
  if (!sessionContext) {
    return '';
  }

  const lines = [];
  
  lines.push('## Conversation Context:');
  lines.push('');

  // Add summary if available
  if (sessionContext.summary) {
    lines.push('### Previous Conversation Summary:');
    lines.push(sessionContext.summary);
    lines.push('');
    lines.push(`*(Summarized ${sessionContext.summarizedCount} earlier messages)*`);
    lines.push('');
  }

  // Add entities
  if (sessionContext.entities.tables.length > 0) {
    lines.push(`**Tables discussed**: ${sessionContext.entities.tables.slice(0, 10).join(', ')}`);
  }

  if (sessionContext.entities.concepts.length > 0) {
    lines.push(`**Topics covered**: ${sessionContext.entities.concepts.slice(0, 10).join(', ')}`);
  }

  // Add recent messages
  if (sessionContext.recentMessages.length > 0) {
    lines.push('');
    lines.push('### Recent Messages:');
    sessionContext.recentMessages.forEach((msg, index) => {
      const role = msg.role === 'user' ? 'User' : 'You';
      lines.push(`${index + 1}. ${role}: ${msg.content.substring(0, 100)}...`);
    });
  }

  lines.push('');
  lines.push(`**Total conversation length**: ${sessionContext.totalMessages} messages`);

  return lines.join('\n');
}

/**
 * Get summarization statistics
 */
export async function getSummarizationStats() {
  try {
    const [stats] = await models.ChatSessions.orm.query(`
      SELECT 
        COUNT(*) as total_sessions,
        COUNT(CASE WHEN context_summary IS NOT NULL THEN 1 END) as summarized_sessions,
        AVG(message_count) as avg_messages_per_session
      FROM chat_sessions
      WHERE is_active = true
    `);

    return {
      totalSessions: parseInt(stats[0]?.total_sessions) || 0,
      summarizedSessions: parseInt(stats[0]?.summarized_sessions) || 0,
      avgMessagesPerSession: parseFloat(stats[0]?.avg_messages_per_session) || 0
    };

  } catch (error) {
    logger.error('Error getting summarization stats:', error);
    return {
      totalSessions: 0,
      summarizedSessions: 0,
      avgMessagesPerSession: 0
    };
  }
}

export default {
  checkAndSummarizeIfNeeded,
  getSessionContextWithSummary,
  buildContextForPrompt,
  getSummarizationStats
};
