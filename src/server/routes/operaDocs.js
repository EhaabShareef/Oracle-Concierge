import express from 'express';
import { ingestOperaDocumentation, getIngestionStatus } from '../../training/operaDocIngestion.js';
import { ingestFromTextFiles, getManualIngestionStatus } from '../../training/manualDocIngestion.js';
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
 * Get manual ingestion status
 */
router.get('/opera-docs/manual/status', async (req, res) => {
  try {
    const status = await getManualIngestionStatus();
    res.json(status);
  } catch (error) {
    logger.error('Error getting manual ingestion status:', error);
    res.status(500).json({ error: 'Failed to get manual ingestion status', details: error.message });
  }
});

/**
 * Start manual documentation ingestion from text files
 */
router.post('/opera-docs/manual/ingest', async (req, res) => {
  try {
    logger.info('Starting manual documentation ingestion from text files...');

    // Start ingestion in background
    ingestFromTextFiles()
      .then(result => {
        logger.info('Manual documentation ingestion completed:', result);
      })
      .catch(error => {
        logger.error('Manual documentation ingestion failed:', error);
      });

    // Return immediately
    res.json({
      success: true,
      message: 'Manual ingestion started in background',
      inputDir: 'data/opera-docs-input/',
      outputDir: 'data/rag/corpus/opera-docs/'
    });

  } catch (error) {
    logger.error('Error starting manual ingestion:', error);
    res.status(500).json({ error: 'Failed to start manual ingestion', details: error.message });
  }
});

export default router;
