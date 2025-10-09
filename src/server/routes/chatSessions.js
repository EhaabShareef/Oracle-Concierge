import express from 'express';
import { chatSessions } from '../../orm/chatSessions.js';
import { models } from '../../orm/models.js';
import { logger } from '../app.js';

const router = express.Router();

/**
 * Get all chat sessions
 */
router.get('/chat-sessions', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const sessions = await chatSessions.getAllSessions(limit);
    
    res.json({
      sessions,
      total: sessions.length
    });
  } catch (error) {
    logger.error('Error getting chat sessions:', error);
    res.status(500).json({ error: 'Failed to get chat sessions' });
  }
});

/**
 * Get specific session with messages
 */
router.get('/chat-sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    const session = await chatSessions.getSessionById(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const messages = await chatSessions.getSessionMessages(sessionId);

    res.json({
      session,
      messages
    });
  } catch (error) {
    logger.error('Error getting session:', error);
    res.status(500).json({ error: 'Failed to get session' });
  }
});

/**
 * Create new chat session
 */
router.post('/chat-sessions', async (req, res) => {
  try {
    const { title } = req.body;
    const session = await chatSessions.createSession(title);
    
    res.json(session);
  } catch (error) {
    logger.error('Error creating session:', error);
    res.status(500).json({ error: 'Failed to create session' });
  }
});

/**
 * Update session title
 */
router.put('/chat-sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'title is required' });
    }

    await chatSessions.update({ title }, { id: sessionId });
    const updated = await chatSessions.getSessionById(sessionId);

    res.json(updated);
  } catch (error) {
    logger.error('Error updating session:', error);
    res.status(500).json({ error: 'Failed to update session' });
  }
});

/**
 * Delete session
 */
router.delete('/chat-sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    await chatSessions.deleteSession(sessionId);
    
    res.json({ success: true, message: 'Session deleted' });
  } catch (error) {
    logger.error('Error deleting session:', error);
    res.status(500).json({ error: 'Failed to delete session' });
  }
});

/**
 * Search sessions
 */
router.get('/chat-sessions/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const limit = parseInt(req.query.limit) || 20;
    
    const sessions = await chatSessions.searchSessions(query, limit);
    
    res.json({
      sessions,
      total: sessions.length,
      query
    });
  } catch (error) {
    logger.error('Error searching sessions:', error);
    res.status(500).json({ error: 'Failed to search sessions' });
  }
});

export default router;
