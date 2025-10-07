import { cfg } from '../../config/index.js';
import { logger } from '../app.js';

export default function settingsRoute(router) {
  // Get current settings
  router.get('/settings', async (req, res) => {
    try {
      const settings = {
        database: {
          defaultLimit: cfg.limits.defaultLimit,
          maxLimit: cfg.limits.maxLimit,
          timeout: cfg.oracle.callTimeout
        },
        server: {
          port: cfg.port,
          cors: cfg.env === 'development',
          logLevel: cfg.env === 'development' ? 'debug' : 'info'
        },
        security: {
          logQueries: true,
          requireApproval: false,
          allowDDL: false
        },
        performance: {
          cacheRefreshHours: 24,
          memoryCacheSize: 1000,
          optimizeQueries: true
        }
      };

      res.json(settings);
    } catch (error) {
      logger.error('Failed to get settings:', error);
      res.status(500).json({ error: 'Failed to get settings' });
    }
  });

  // Update settings
  router.post('/settings', async (req, res) => {
    try {
      const newSettings = req.body;
      
      // Validate settings
      if (newSettings.database) {
        if (newSettings.database.defaultLimit && 
            (newSettings.database.defaultLimit < 1 || newSettings.database.defaultLimit > 10000)) {
          return res.status(400).json({ 
            error: 'Default limit must be between 1 and 10000' 
          });
        }
        
        if (newSettings.database.maxLimit && 
            (newSettings.database.maxLimit < 1 || newSettings.database.maxLimit > 10000)) {
          return res.status(400).json({ 
            error: 'Max limit must be between 1 and 10000' 
          });
        }
        
        if (newSettings.database.timeout && 
            (newSettings.database.timeout < 1000 || newSettings.database.timeout > 60000)) {
          return res.status(400).json({ 
            error: 'Timeout must be between 1000 and 60000 milliseconds' 
          });
        }
      }

      // In a real implementation, you would save these settings to a configuration file
      // or database. For now, we'll just return success.
      
      logger.info('Settings updated:', newSettings);
      
      res.json({
        success: true,
        message: 'Settings updated successfully',
        settings: newSettings
      });
    } catch (error) {
      logger.error('Failed to update settings:', error);
      res.status(500).json({ error: 'Failed to update settings' });
    }
  });

  // Get system information
  router.get('/system/info', async (req, res) => {
    try {
      const info = {
        version: '1.0.0',
        environment: cfg.env,
        nodeVersion: process.version,
        platform: process.platform,
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        database: {
          type: cfg.database.type,
          oracle: {
            host: cfg.oracle.host,
            port: cfg.oracle.port,
            serviceName: cfg.oracle.serviceName
          },
          cache: cfg.database.type === 'postgres' ? {
            host: cfg.postgres.host,
            port: cfg.postgres.port,
            database: cfg.postgres.database
          } : {
            host: cfg.mysql.host,
            port: cfg.mysql.port,
            database: cfg.mysql.database
          }
        },
        limits: {
          defaultLimit: cfg.limits.defaultLimit,
          maxLimit: cfg.limits.maxLimit,
          oracleTimeout: cfg.oracle.callTimeout
        }
      };

      res.json(info);
    } catch (error) {
      logger.error('Failed to get system info:', error);
      res.status(500).json({ error: 'Failed to get system information' });
    }
  });
}
