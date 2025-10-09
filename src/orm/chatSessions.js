import { orm } from './index.js';
import { BaseModel } from './models.js';
import { logger } from '../server/app.js';

/**
 * Chat Sessions Model
 * Manages conversation threads like ChatGPT
 */

export class ChatSessions extends BaseModel {
  constructor() {
    super('chat_sessions');
  }

  /**
   * Create a new chat session
   */
  async createSession(title = null) {
    const sessionId = this.generateSessionId();
    const autoTitle = title || 'New Chat';

    const session = await this.create({
      id: sessionId,
      title: autoTitle,
      created_at: new Date(),
      updated_at: new Date(),
      message_count: 0,
      last_message: null,
      context_summary: null,
      is_active: true
    });

    logger.info(`Created new chat session: ${sessionId}`);
    return session;
  }

  /**
   * Get all sessions for a user (ordered by most recent)
   */
  async getAllSessions(limit = 50) {
    return await this.find(
      { is_active: true },
      { orderBy: 'updated_at DESC', limit }
    );
  }

  /**
   * Get session by ID
   */
  async getSessionById(sessionId) {
    return await this.findOne({ id: sessionId });
  }

  /**
   * Update session with new message
   */
  async updateSession(sessionId, lastMessage, contextSummary = null) {
    const session = await this.getSessionById(sessionId);
    
    if (!session) {
      logger.warn(`Session not found: ${sessionId}`);
      return null;
    }

    // Auto-generate title from first message if still "New Chat"
    let title = session.title;
    if (title === 'New Chat' && session.message_count === 0) {
      title = this.generateTitle(lastMessage);
    }

    return await this.update(
      {
        title,
        updated_at: new Date(),
        message_count: session.message_count + 1,
        last_message: lastMessage,
        context_summary: contextSummary ? JSON.stringify(contextSummary) : session.context_summary
      },
      { id: sessionId }
    );
  }

  /**
   * Delete session (soft delete)
   */
  async deleteSession(sessionId) {
    return await this.update(
      { is_active: false },
      { id: sessionId }
    );
  }

  /**
   * Get session messages
   */
  async getSessionMessages(sessionId) {
    const [messages] = await this.orm.query(`
      SELECT id, ts, user_text, message_role, message_content, 
             intent, sql_preview, row_count, oracle_ms, 
             tool_calls, quality_score
      FROM chat_logs
      WHERE session_id = $1
      ORDER BY ts ASC
    `, [sessionId]);

    return messages || [];
  }

  /**
   * Generate session ID
   */
  generateSessionId() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 9);
    return `session_${timestamp}_${random}`;
  }

  /**
   * Auto-generate chat title from first message
   */
  generateTitle(message) {
    if (!message) return 'New Chat';

    // Truncate to reasonable length
    let title = message.trim();
    
    // Remove common prefixes
    title = title.replace(/^(show me|find|get|list|what|how|tell me about)\s+/i, '');
    
    // Capitalize first letter
    title = title.charAt(0).toUpperCase() + title.slice(1);
    
    // Truncate if too long
    if (title.length > 50) {
      title = title.substring(0, 47) + '...';
    }

    // If still too generic, add context
    if (title.length < 10) {
      title = `Chat about ${title}`;
    }

    return title;
  }

  /**
   * Search sessions by title or content
   */
  async searchSessions(query, limit = 20) {
    const [sessions] = await this.orm.query(`
      SELECT DISTINCT s.*
      FROM chat_sessions s
      LEFT JOIN chat_logs l ON l.session_id = s.id
      WHERE s.is_active = true
        AND (
          s.title ILIKE $1
          OR s.last_message ILIKE $1
          OR l.user_text ILIKE $1
        )
      ORDER BY s.updated_at DESC
      LIMIT $2
    `, [`%${query}%`, limit]);

    return sessions || [];
  }
}

export const chatSessions = new ChatSessions();
