import express from 'express';
import { getPostgresPool } from '../../db/postgres.js';
import { models } from '../../orm/models.js';
import { logger } from '../app.js';

const router = express.Router();

/**
 * Get LLM Analytics - Real-time LLM performance metrics
 */
router.get('/analytics/llm', async (req, res) => {
  try {
    // Get chat session stats from PostgreSQL
    const pool = await getPostgresPool();
    
    // Total queries processed
    const totalQueries = await pool.query(`
      SELECT COUNT(*) as total 
      FROM chat_sessions.messages 
      WHERE role = 'user'
    `);
    
    // Recent queries (last 24 hours)
    const recentQueries = await pool.query(`
      SELECT COUNT(*) as total 
      FROM chat_sessions.messages 
      WHERE role = 'user' 
        AND created_at > NOW() - INTERVAL '24 hours'
    `);
    
    // Average session length
    const avgSessionLength = await pool.query(`
      SELECT AVG(message_count) as avg_length
      FROM (
        SELECT session_id, COUNT(*) as message_count
        FROM chat_sessions.messages
        GROUP BY session_id
      ) as session_counts
    `);
    
    // Vector search usage stats
    const vectorStats = await pool.query(`
      SELECT COUNT(*) as total_docs,
             COUNT(CASE WHEN embedding IS NOT NULL THEN 1 END) as embedded_docs
      FROM rag.documents
    `);
    
    // Intent detection patterns (from recent queries)
    const intentPatterns = await pool.query(`
      SELECT 
        metadata->>'intent' as intent_type,
        COUNT(*) as count
      FROM chat_sessions.messages
      WHERE role = 'assistant'
        AND metadata->>'intent' IS NOT NULL
        AND created_at > NOW() - INTERVAL '7 days'
      GROUP BY metadata->>'intent'
      ORDER BY count DESC
      LIMIT 10
    `);
    
    res.json({
      totalQueries: parseInt(totalQueries.rows[0]?.total || 0),
      recentQueries: parseInt(recentQueries.rows[0]?.total || 0),
      avgSessionLength: parseFloat(avgSessionLength.rows[0]?.avg_length || 0).toFixed(1),
      vectorDocs: parseInt(vectorStats.rows[0]?.total_docs || 0),
      embeddedDocs: parseInt(vectorStats.rows[0]?.embedded_docs || 0),
      intentPatterns: intentPatterns.rows,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    logger.error('Error getting LLM analytics:', error);
    res.status(500).json({ error: 'Failed to get analytics' });
  }
});

/**
 * Get Vector Search Analytics
 */
router.get('/analytics/vector', async (req, res) => {
  try {
    const pool = await getPostgresPool();
    
    // Total documents and embeddings
    const docStats = await pool.query(`
      SELECT 
        COUNT(*) as total_docs,
        COUNT(CASE WHEN embedding IS NOT NULL THEN 1 END) as embedded_docs,
        COUNT(DISTINCT topic) as unique_topics,
        COUNT(DISTINCT category) as unique_categories
      FROM rag.documents
    `);
    
    // Top topics
    const topTopics = await pool.query(`
      SELECT 
        topic,
        COUNT(*) as doc_count,
        AVG(priority) as avg_priority
      FROM rag.documents
      WHERE topic IS NOT NULL
      GROUP BY topic
      ORDER BY doc_count DESC
      LIMIT 10
    `);
    
    // Recent embeddings
    const recentEmbeddings = await pool.query(`
      SELECT doc_id, title, created_at
      FROM rag.documents
      ORDER BY created_at DESC
      LIMIT 5
    `);
    
    res.json({
      totalDocs: parseInt(docStats.rows[0]?.total_docs || 0),
      embeddedDocs: parseInt(docStats.rows[0]?.embedded_docs || 0),
      topics: parseInt(docStats.rows[0]?.unique_topics || 0),
      categories: parseInt(docStats.rows[0]?.unique_categories || 0),
      topTopics: topTopics.rows,
      recentEmbeddings: recentEmbeddings.rows,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    logger.error('Error getting vector analytics:', error);
    res.status(500).json({ error: 'Failed to get vector analytics' });
  }
});

/**
 * Get Intent Monitoring Data
 */
router.get('/analytics/intents', async (req, res) => {
  try {
    const pool = await getPostgresPool();
    
    // Intent distribution over time
    const intentDistribution = await pool.query(`
      SELECT 
        metadata->>'businessCategory' as category,
        COUNT(*) as count,
        DATE(created_at) as date
      FROM chat_sessions.messages
      WHERE role = 'user'
        AND created_at > NOW() - INTERVAL '7 days'
        AND metadata->>'businessCategory' IS NOT NULL
      GROUP BY metadata->>'businessCategory', DATE(created_at)
      ORDER BY date DESC, count DESC
      LIMIT 50
    `);
    
    // Most common queries
    const commonQueries = await pool.query(`
      SELECT 
        content,
        COUNT(*) as frequency,
        metadata->>'businessCategory' as category
      FROM chat_sessions.messages
      WHERE role = 'user'
        AND created_at > NOW() - INTERVAL '30 days'
      GROUP BY content, metadata->>'businessCategory'
      HAVING COUNT(*) > 1
      ORDER BY frequency DESC
      LIMIT 10
    `);
    
    res.json({
      intentDistribution: intentDistribution.rows,
      commonQueries: commonQueries.rows,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    logger.error('Error getting intent analytics:', error);
    res.status(500).json({ error: 'Failed to get intent analytics' });
  }
});

export default router;

