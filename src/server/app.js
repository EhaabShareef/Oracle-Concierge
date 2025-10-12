import express from 'express';
import pino from 'pino';
import { cfg } from '../config/index.js';
import { loadCacheToMemory } from '../cache/cacheService.js';
import askRoute from './routes/ask.js';
import feedbackRoute from './routes/feedback.js';
import learningRoute from './routes/learning.js';
import connectionsRoute from './routes/connections.js';
import cacheRoute from './routes/cache.js';
import settingsRoute from './routes/settings.js';
import chatLLMRoute from './routes/chatLLM.js';
import knowledgeRoute from './routes/knowledge.js';
import operaDocsRoute from './routes/operaDocs.js';
import chatSessionsRoute from './routes/chatSessions.js';
import analyticsRoute from './routes/analytics.js';

const logger = pino({ 
  level: cfg.env === 'development' ? 'debug' : 'info',
  transport: cfg.env === 'development' ? {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  } : undefined
});

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS middleware for development
if (cfg.env === 'development') {
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API routes
const router = express.Router();
askRoute(router);
feedbackRoute(router);
learningRoute(router);
connectionsRoute(router);
cacheRoute(router);
settingsRoute(router);
app.use('/api', router);

// LLM routes (separate router for cleaner organization)
app.use('/api', chatLLMRoute);

// Knowledge routes
app.use('/api/knowledge', knowledgeRoute);

// OPERA documentation routes
app.use('/api', operaDocsRoute);

// Chat sessions routes
app.use('/api', chatSessionsRoute);

// Analytics routes
app.use('/api', analyticsRoute);

// Static files (for the React UI)
app.use(express.static('dist'));

// Root endpoint - serve React app
app.get('/', (req, res) => {
  res.sendFile('index.html', { root: 'dist' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  
  res.status(err.status || 500).json({
    error: cfg.env === 'development' ? err.message : 'Internal server error',
    ...(cfg.env === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path,
    method: req.method
  });
});

export async function start() {
  try {
    // Load cache to memory
    logger.info('Loading cache to memory...');
    await loadCacheToMemory();
    logger.info('Cache loaded successfully');
    
    // Start server
    const server = app.listen(cfg.port, () => {
      logger.info(`Query Concierge server listening on port ${cfg.port}`);
      logger.info(`Environment: ${cfg.env}`);
      logger.info(`Health check: http://localhost:${cfg.port}/health`);
      logger.info(`API docs: http://localhost:${cfg.port}/`);
    });
    
    // Graceful shutdown
    process.on('SIGTERM', () => {
      logger.info('SIGTERM received, shutting down gracefully');
      server.close(() => {
        logger.info('Server closed');
        process.exit(0);
      });
    });
    
    process.on('SIGINT', () => {
      logger.info('SIGINT received, shutting down gracefully');
      server.close(() => {
        logger.info('Server closed');
        process.exit(0);
      });
    });
    
    return server;
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

export { app, logger };
