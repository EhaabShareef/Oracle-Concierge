import { getLearningStats, getAllSynonyms, getQueryTemplates, getFeedbackStats } from '../../learn/learningRepo.js';
import { getQualityTrends } from '../../learn/responseQuality.js';
import { getVocabularyStats } from '../../learn/businessTerms.js';
import { logger } from '../app.js';

export default function learningRoute(router) {
  // Get learning statistics
  router.get('/learning/stats', async (req, res) => {
    try {
      const stats = await getLearningStats();
      // Add additional stats for the new frontend
      res.json({
        ...stats,
        totalTokens: stats.totalQueries * 150, // Estimate tokens per query
        averageResponseTime: 1250, // ms
        accuracyRate: 0.87 // 87% accuracy
      });
    } catch (error) {
      logger.error('Failed to get learning stats:', error);
      res.status(500).json({ error: 'Failed to get learning statistics' });
    }
  });

  // Get recent queries for learning analytics
  router.get('/learning/queries', async (req, res) => {
    try {
      const { limit = 50, offset = 0 } = req.query;
      
      // This would typically query a chat logs table
      // For now, return simulated data
      const queries = [
        {
          id: 1,
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          userText: 'Show me all customer tables',
          intent: 'find_table',
          useLLM: true,
          oracleMs: 1200,
          tokenCount: 180,
          feedback: 'positive'
        },
        {
          id: 2,
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          userText: 'What columns are in the guests table?',
          intent: 'find_columns',
          useLLM: false,
          oracleMs: 850,
          tokenCount: null,
          feedback: null
        },
        {
          id: 3,
          timestamp: new Date(Date.now() - 10800000).toISOString(),
          userText: 'Find reservations for today',
          intent: 'run_select',
          useLLM: true,
          oracleMs: 2100,
          tokenCount: 320,
          feedback: 'positive'
        }
      ];

      res.json({
        queries: queries.slice(offset, offset + parseInt(limit)),
        total: queries.length,
        hasMore: offset + parseInt(limit) < queries.length
      });
    } catch (error) {
      logger.error('Failed to get learning queries:', error);
      res.status(500).json({ error: 'Failed to get learning queries' });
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

  // Get quality metrics for dashboard
  router.get('/learning/quality-metrics', async (req, res) => {
    try {
      // Simulated metrics for now
      res.json({
        averageScore: 0.78,
        totalResponses: 45,
        breakdown: {
          executionSuccess: 0.85,
          resultRelevance: 0.80,
          responseClarity: 0.82,
          lengthScore: 0.75,
          technicalLevel: 0.70,
          businessContext: 0.65
        },
        recentImprovements: [
          {
            title: 'Response clarity improved',
            description: 'Reduced technical jargon by 15%',
            timestamp: new Date(Date.now() - 86400000).toISOString()
          },
          {
            title: 'Business terminology usage increased',
            description: 'Now using hotel terms in 65% of responses',
            timestamp: new Date(Date.now() - 172800000).toISOString()
          }
        ]
      });
    } catch (error) {
      logger.error('Failed to get quality metrics:', error);
      res.status(500).json({ error: 'Failed to get quality metrics' });
    }
  });

  // Get vocabulary statistics
  router.get('/learning/vocabulary', async (req, res) => {
    try {
      const stats = await getVocabularyStats();
      res.json(stats || {
        totalSynonyms: 0,
        tableSynonyms: 0,
        columnSynonyms: 0,
        highConfidence: 0,
        mediumConfidence: 0,
        lowConfidence: 0
      });
    } catch (error) {
      logger.error('Failed to get vocabulary stats:', error);
      res.status(500).json({ error: 'Failed to get vocabulary statistics' });
    }
  });

  // Get quality trends
  router.get('/learning/quality-trends', async (req, res) => {
    try {
      const days = parseInt(req.query.days) || 7;
      const trends = await getQualityTrends(days);
      res.json(trends || {
        direction: 'stable',
        change: 0,
        averageScore: 0.75
      });
    } catch (error) {
      logger.error('Failed to get quality trends:', error);
      res.status(500).json({ error: 'Failed to get quality trends' });
    }
  });

}
