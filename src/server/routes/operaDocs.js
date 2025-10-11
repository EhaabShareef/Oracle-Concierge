import express from 'express';
import { ingestOperaDocumentation, getIngestionStatus } from '../../training/operaDocIngestion.js';
import { ingestFromTextFiles, getManualIngestionStatus } from '../../training/manualDocIngestion.js';
import { startEnhancedIngestion, getIngestionStatus as getEnhancedStatus, resetIngestionState } from '../../training/enhancedOperaDocsIngestion.js';
import { logger } from '../app.js';

const router = express.Router();

/**
 * Get current ingestion status
 */
router.get('/opera-docs/status', async (req, res) => {
  try {
    const status = await getIngestionStatus();
    res.json(status);
  } catch (error) {
    logger.error('Error getting ingestion status:', error);
    res.status(500).json({ error: 'Failed to get status', details: error.message });
  }
});

/**
 * Start documentation ingestion
 */
router.post('/opera-docs/ingest', async (req, res) => {
  try {
    const options = {
      maxPages: req.body.maxPages || 500,
      maxDepth: req.body.maxDepth || 5,
      delayMs: req.body.delayMs || 1000,
      resumeFromProgress: req.body.resumeFromProgress !== false
    };

    logger.info('Starting OPERA documentation ingestion with options:', options);

    // Start ingestion in background
    ingestOperaDocumentation(options)
      .then(result => {
        logger.info('OPERA documentation ingestion completed:', result);
      })
      .catch(error => {
        logger.error('OPERA documentation ingestion failed:', error);
      });

    // Return immediately
    res.json({
      success: true,
      message: 'Ingestion started in background',
      options
    });

  } catch (error) {
    logger.error('Error starting ingestion:', error);
    res.status(500).json({ error: 'Failed to start ingestion', details: error.message });
  }
});

/**
 * Get ingestion statistics
 */
router.get('/opera-docs/stats', async (req, res) => {
  try {
    const status = await getIngestionStatus();
    
    res.json({
      totalPages: status.totalPages || 0,
      visitedUrls: status.visitedUrls || 0,
      generatedDocs: status.generatedDocs || 0,
      queueSize: status.queueSize || 0,
      inProgress: status.inProgress || false,
      lastUpdated: status.lastUpdated
    });
  } catch (error) {
    logger.error('Error getting stats:', error);
    res.status(500).json({ error: 'Failed to get stats', details: error.message });
  }
});

/**
 * Get enhanced manual ingestion status
 */
router.get('/opera-docs/manual/status', async (req, res) => {
  try {
    const status = await getEnhancedStatus();
    res.json(status);
  } catch (error) {
    logger.error('Error getting enhanced ingestion status:', error);
    res.status(500).json({ error: 'Failed to get enhanced ingestion status', details: error.message });
  }
});

/**
 * Start enhanced manual documentation ingestion from OPERA docs
 */
router.post('/opera-docs/manual/ingest', async (req, res) => {
  try {
    logger.info('Starting enhanced OPERA documentation ingestion...');

    // Start enhanced ingestion in background
    startEnhancedIngestion()
      .then(result => {
        logger.info('Enhanced OPERA documentation ingestion completed:', result);
      })
      .catch(error => {
        logger.error('Enhanced OPERA documentation ingestion failed:', error);
      });

    // Return immediately
    res.json({
      success: true,
      message: 'Enhanced OPERA docs ingestion started in background',
      inputDir: 'data/opera-docs-input/_Grouped/',
      outputDir: 'data/rag/corpus/opera-docs/',
      features: [
        'Real-time progress tracking',
        'File-by-file processing',
        'Embedding generation',
        'Hierarchical organization',
        'Progress persistence'
      ]
    });

  } catch (error) {
    logger.error('Error starting enhanced ingestion:', error);
    res.status(500).json({ error: 'Failed to start enhanced ingestion', details: error.message });
  }
});

/**
 * Reset ingestion state
 */
router.post('/opera-docs/manual/reset', async (req, res) => {
  try {
    await resetIngestionState();
    res.json({
      success: true,
      message: 'Ingestion state reset successfully'
    });
  } catch (error) {
    logger.error('Error resetting ingestion state:', error);
    res.status(500).json({ error: 'Failed to reset ingestion state', details: error.message });
  }
});

export default router;
