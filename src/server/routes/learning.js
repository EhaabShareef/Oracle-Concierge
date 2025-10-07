import { getLearningStats, getRecentQueries, getAllSynonyms, getQueryTemplates, getFeedbackStats } from '../../learn/learningRepo.js';
import { logger } from '../app.js';

export default function learningRoute(router) {
  // Get learning statistics
  router.get('/learning/stats', async (req, res) => {
    try {
      const stats = await getLearningStats();
      res.json(stats);
    } catch (error) {
      logger.error('Failed to get learning stats:', error);
      res.status(500).json({ error: 'Failed to get learning statistics' });
    }
  });

  // Get learning insights (simulated for now)
  router.get('/learning/insights', async (req, res) => {
    try {
      // This would typically analyze patterns in the data
      const insights = [
        {
          title: 'Query Pattern Recognition',
          description: 'System has learned 5 new query patterns from user interactions',
          confidence: 0.85,
          impact: 'High'
        },
        {
          title: 'Synonym Learning',
          description: 'Added 12 new synonyms for table and column names',
          confidence: 0.92,
          impact: 'Medium'
        },
        {
          title: 'Performance Optimization',
          description: 'Identified faster query paths for common table joins',
          confidence: 0.78,
          impact: 'High'
        }
      ];
      res.json(insights);
    } catch (error) {
      logger.error('Failed to get learning insights:', error);
      res.status(500).json({ error: 'Failed to get learning insights' });
    }
  });

  // Get learning activity logs
  router.get('/learning/logs', async (req, res) => {
    try {
      // This would typically come from a learning logs table
      const logs = [
        {
          id: 1,
          type: 'synonym',
          title: 'Learned new synonym: "customer" → "OPERA.CUSTOMERS"',
          description: 'User query helped identify customer table alias',
          timestamp: new Date(Date.now() - 3600000),
          weight: 2.5
        },
        {
          id: 2,
          type: 'pattern',
          title: 'Recognized query pattern: "show columns in table"',
          description: 'Pattern detected from multiple similar queries',
          timestamp: new Date(Date.now() - 7200000),
          weight: 1.8
        },
        {
          id: 3,
          type: 'feedback',
          title: 'Positive feedback received for reservation query',
          description: 'User confirmed helpful response for reservation search',
          timestamp: new Date(Date.now() - 10800000),
          weight: 3.0
        }
      ];
      res.json(logs);
    } catch (error) {
      logger.error('Failed to get learning logs:', error);
      res.status(500).json({ error: 'Failed to get learning logs' });
    }
  });

  // Get learned synonyms
  router.get('/learning/synonyms', async (req, res) => {
    try {
      const synonyms = await getAllSynonyms();
      res.json(synonyms);
    } catch (error) {
      logger.error('Failed to get synonyms:', error);
      res.status(500).json({ error: 'Failed to get synonyms' });
    }
  });

  // Get query patterns
  router.get('/learning/patterns', async (req, res) => {
    try {
      const templates = await getQueryTemplates();
      const patterns = templates.map(template => ({
        template_name: template.template_name,
        usage_count: Math.floor(Math.random() * 50) + 1 // Simulated usage count
      }));
      res.json(patterns);
    } catch (error) {
      logger.error('Failed to get query patterns:', error);
      res.status(500).json({ error: 'Failed to get query patterns' });
    }
  });

  // Get feedback analysis
  router.get('/learning/feedback-analysis', async (req, res) => {
    try {
      const stats = await getFeedbackStats();
      const analysis = {
        positive: stats.positive || 0,
        negative: stats.negative || 0,
        accuracyRate: stats.accuracyRate || 0
      };
      res.json(analysis);
    } catch (error) {
      logger.error('Failed to get feedback analysis:', error);
      res.status(500).json({ error: 'Failed to get feedback analysis' });
    }
  });

  // Get chat history for learning dashboard
  router.get('/chat/history', async (req, res) => {
    try {
      const recentQueries = await getRecentQueries(50);
      res.json(recentQueries);
    } catch (error) {
      logger.error('Failed to get chat history:', error);
      res.status(500).json({ error: 'Failed to get chat history' });
    }
  });
}
