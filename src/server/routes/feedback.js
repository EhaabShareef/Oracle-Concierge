import { saveFeedback } from '../../learn/learningRepo.js';
import { learnFromFeedback } from '../../learn/learningService.js';
import { loadCacheToMemory } from '../../cache/cacheService.js';

export default function feedbackRoute(router) {
  router.post('/feedback', async (req, res) => {
    try {
      const { chatLogId, targetId, verdict, suggestedAlias } = req.body;
      
      // Validate required fields
      if (!chatLogId || !verdict) {
        return res.status(400).json({ 
          error: 'chatLogId and verdict are required' 
        });
      }
      
      if (!['up', 'down'].includes(verdict)) {
        return res.status(400).json({ 
          error: 'verdict must be "up" or "down"' 
        });
      }
      
      // Save feedback
      await saveFeedback({ 
        chatLogId: parseInt(chatLogId), 
        targetId, 
        verdict, 
        suggestedAlias 
      });
      
      // Learn from feedback if alias is provided
      if (suggestedAlias && targetId) {
        await learnFromFeedback({
          targetId,
          verdict,
          suggestedAlias
        });
      }
      
      res.json({ 
        ok: true, 
        message: 'Feedback recorded successfully' 
      });
      
    } catch (error) {
      console.error('Feedback error:', error);
      res.status(500).json({ 
        error: 'Failed to save feedback: ' + error.message 
      });
    }
  });
  
  // Get feedback for a specific chat log
  router.get('/feedback/:chatLogId', async (req, res) => {
    try {
      const { getFeedbackForChatLog } = await import('../../learn/learningRepo.js');
      const chatLogId = parseInt(req.params.chatLogId);
      
      if (!chatLogId || chatLogId <= 0) {
        return res.status(400).json({ error: 'Invalid chatLogId' });
      }
      
      const feedback = await getFeedbackForChatLog(chatLogId);
      
      res.json({
        chatLogId,
        feedback
      });
      
    } catch (error) {
      console.error('Get feedback error:', error);
      res.status(500).json({ 
        error: 'Failed to retrieve feedback: ' + error.message 
      });
    }
  });
  
  // Get learning statistics
  router.get('/stats', async (req, res) => {
    try {
      const { getLearningStats, getPopularQueries, getRecentQueries } = await import('../../learn/learningRepo.js');
      
      const [stats, popularQueries, recentQueries] = await Promise.all([
        getLearningStats(),
        getPopularQueries(10),
        getRecentQueries(20)
      ]);
      
      res.json({
        stats,
        popularQueries,
        recentQueries
      });
      
    } catch (error) {
      console.error('Stats error:', error);
      res.status(500).json({ 
        error: 'Failed to retrieve stats: ' + error.message 
      });
    }
  });
}
