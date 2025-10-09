import { logger } from '../server/app.js';

/**
 * Context Memory System
 * Maintains conversation history for multi-turn interactions
 */

// In-memory session store (in production, use Redis or database)
const sessions = new Map();
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

/**
 * Get or create session
 */
export function getSession(sessionId) {
  if (!sessionId) {
    sessionId = generateSessionId();
  }

  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, {
      id: sessionId,
      history: [],
      mentionedEntities: {
        tables: new Set(),
        columns: new Set(),
        concepts: new Set()
      },
      currentFocus: null,
      createdAt: new Date(),
      lastActivity: new Date()
    });
  }

  const session = sessions.get(sessionId);
  session.lastActivity = new Date();

  return session;
}

/**
 * Add interaction to session
 */
export function addToSession(sessionId, interaction) {
  const session = getSession(sessionId);

  session.history.push({
    timestamp: new Date(),
    userQuery: interaction.userQuery,
    llmResponse: interaction.llmResponse,
    toolsUsed: interaction.toolsUsed || [],
    entities: interaction.entities || {}
  });

  // Update mentioned entities
  if (interaction.entities) {
    if (interaction.entities.tables) {
      interaction.entities.tables.forEach(t => session.mentionedEntities.tables.add(t));
    }
    if (interaction.entities.columns) {
      interaction.entities.columns.forEach(c => session.mentionedEntities.columns.add(c));
    }
  }

  // Update current focus
  if (interaction.entities?.tables && interaction.entities.tables.length > 0) {
    session.currentFocus = interaction.entities.tables[0];
  }

  // Keep only last 10 interactions
  if (session.history.length > 10) {
    session.history = session.history.slice(-10);
  }

  logger.debug(`Session ${sessionId}: Added interaction, history length: ${session.history.length}`);

  return session;
}

/**
 * Get conversation context for LLM
 */
export function getConversationContext(sessionId) {
  const session = getSession(sessionId);

  if (session.history.length === 0) {
    return null;
  }

  const context = {
    recentQueries: session.history.slice(-3).map(h => h.userQuery),
    mentionedTables: Array.from(session.mentionedEntities.tables),
    mentionedColumns: Array.from(session.mentionedEntities.columns),
    currentFocus: session.currentFocus,
    conversationLength: session.history.length
  };

  return context;
}

/**
 * Build context summary for LLM prompt
 */
export function buildContextSummary(sessionId) {
  const context = getConversationContext(sessionId);

  if (!context || context.conversationLength === 0) {
    return '';
  }

  const lines = [];
  
  lines.push('## Conversation Context:');
  
  if (context.currentFocus) {
    lines.push(`- Currently discussing: ${context.currentFocus}`);
  }

  if (context.mentionedTables.length > 0) {
    lines.push(`- Tables mentioned: ${context.mentionedTables.slice(0, 5).join(', ')}`);
  }

  if (context.recentQueries.length > 0) {
    lines.push('- Recent questions:');
    context.recentQueries.forEach((q, i) => {
      lines.push(`  ${i + 1}. "${q}"`);
    });
  }

  return lines.join('\n');
}

/**
 * Clean up expired sessions
 */
export function cleanupSessions() {
  const now = Date.now();
  let cleaned = 0;

  for (const [sessionId, session] of sessions.entries()) {
    if (now - session.lastActivity.getTime() > SESSION_TIMEOUT) {
      sessions.delete(sessionId);
      cleaned++;
    }
  }

  if (cleaned > 0) {
    logger.info(`Cleaned up ${cleaned} expired sessions`);
  }

  return cleaned;
}

/**
 * Generate session ID
 */
function generateSessionId() {
  return `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

/**
 * Get session statistics
 */
export function getSessionStats() {
  return {
    activeSessions: sessions.size,
    totalInteractions: Array.from(sessions.values()).reduce((sum, s) => sum + s.history.length, 0),
    avgInteractionsPerSession: sessions.size > 0 
      ? Array.from(sessions.values()).reduce((sum, s) => sum + s.history.length, 0) / sessions.size 
      : 0
  };
}

// Cleanup expired sessions every 5 minutes
setInterval(cleanupSessions, 5 * 60 * 1000);

export default {
  getSession,
  addToSession,
  getConversationContext,
  buildContextSummary,
  getSessionStats
};
