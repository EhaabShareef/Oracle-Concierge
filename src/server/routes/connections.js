import { cfg } from '../../config/index.js';
import { withOra } from '../../db/oracle.js';
import { orm } from '../../orm/index.js';
import { logger } from '../app.js';

export default function connectionsRoute(router) {
  // Get connection status
  router.get('/connections/status', async (req, res) => {
    try {
      const connections = {
        oracle: {
          host: cfg.oracle.host,
          port: cfg.oracle.port,
          user: cfg.oracle.user,
          database: cfg.oracle.serviceName || cfg.oracle.sid,
          status: 'unknown'
        },
        cache: {
          host: cfg.database.type === 'postgres' ? cfg.postgres.host : cfg.mysql.host,
          port: cfg.database.type === 'postgres' ? cfg.postgres.port : cfg.mysql.port,
          user: cfg.database.type === 'postgres' ? cfg.postgres.user : cfg.mysql.user,
          database: cfg.database.type === 'postgres' ? cfg.postgres.database : cfg.mysql.database,
          status: 'unknown'
        }
      };

      // Test Oracle connection
      try {
        await withOra(async (conn) => {
          await conn.execute('SELECT 1 FROM DUAL');
        });
        connections.oracle.status = 'connected';
        connections.oracle.lastTested = new Date();
      } catch (error) {
        connections.oracle.status = 'error';
        connections.oracle.error = error.message;
        connections.oracle.lastTested = new Date();
      }

      // Test cache connection
      try {
        await orm.query('SELECT 1');
        connections.cache.status = 'connected';
        connections.cache.lastTested = new Date();
      } catch (error) {
        connections.cache.status = 'error';
        connections.cache.error = error.message;
        connections.cache.lastTested = new Date();
      }

      res.json(connections);
    } catch (error) {
      logger.error('Failed to get connection status:', error);
      res.status(500).json({ error: 'Failed to get connection status' });
    }
  });

  // Test specific connection
  router.post('/connections/test/:type', async (req, res) => {
    const { type } = req.params;
    
    try {
      if (type === 'oracle') {
        await withOra(async (conn) => {
          await conn.execute('SELECT 1 FROM DUAL');
        });
        res.json({ success: true, message: 'Oracle connection successful' });
      } else if (type === 'cache') {
        await orm.query('SELECT 1');
        res.json({ success: true, message: 'Cache database connection successful' });
      } else {
        res.status(400).json({ success: false, error: 'Invalid connection type' });
      }
    } catch (error) {
      logger.error(`Failed to test ${type} connection:`, error);
      res.json({ success: false, error: error.message });
    }
  });

  // Get system status
  router.get('/status', async (req, res) => {
    try {
      let oracleStatus = false;
      let cacheStatus = false;

      // Test Oracle
      try {
        await withOra(async (conn) => {
          await conn.execute('SELECT 1 FROM DUAL');
        });
        oracleStatus = true;
      } catch (error) {
        logger.debug('Oracle connection test failed:', error.message);
      }

      // Test cache
      try {
        await orm.query('SELECT 1');
        cacheStatus = true;
      } catch (error) {
        logger.debug('Cache connection test failed:', error.message);
      }

      const overallStatus = oracleStatus && cacheStatus ? 'healthy' : 'degraded';

      res.json({
        status: overallStatus,
        connections: {
          oracle: oracleStatus,
          cache: cacheStatus
        },
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      });
    } catch (error) {
      logger.error('Failed to get system status:', error);
      res.status(500).json({ 
        status: 'error',
        error: 'Failed to check system status',
        timestamp: new Date().toISOString()
      });
    }
  });
}
