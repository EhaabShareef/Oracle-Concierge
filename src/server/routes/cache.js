import { models } from '../../orm/models.js';
import { loadCacheToMemory } from '../../cache/cacheService.js';
import { ingestOracleMetadata } from '../../ingest/oracleIntrospect.js';
import { logger } from '../app.js';

export default function cacheRoute(router) {
  // Get cache statistics
  router.get('/cache/stats', async (req, res) => {
    try {
      const [tableCount, columnCount, relationshipCount] = await Promise.all([
        models.TablesCache.count(),
        models.ColumnsCache.count(),
        models.Relationships.count()
      ]);

      // Get some table details
      const sampleTables = await models.TablesCache.find({}, { limit: 5 });
      const tableDetails = sampleTables.map(table => ({
        name: table.table_name,
        columns: 0 // Would need to count columns per table
      }));

      // Get column type distribution
      const allColumns = await models.ColumnsCache.find();
      const columnTypes = {};
      allColumns.forEach(col => {
        columnTypes[col.data_type] = (columnTypes[col.data_type] || 0) + 1;
      });

      const stats = {
        tables: tableCount,
        columns: columnCount,
        relationships: relationshipCount,
        tableDetails,
        columnTypes,
        age: 'Recently updated', // Would calculate from last refresh
        memoryUsage: '~2.5MB' // Would calculate actual memory usage
      };

      res.json(stats);
    } catch (error) {
      logger.error('Failed to get cache stats:', error);
      res.status(500).json({ error: 'Failed to get cache statistics' });
    }
  });

  // Get refresh history
  router.get('/cache/history', async (req, res) => {
    try {
      // This would typically come from a refresh logs table
      // For now, return simulated data
      const history = [
        {
          id: 1,
          timestamp: new Date(Date.now() - 3600000), // 1 hour ago
          success: true,
          duration: 45.2,
          tablesProcessed: 2132,
          columnsProcessed: 175096
        },
        {
          id: 2,
          timestamp: new Date(Date.now() - 86400000), // 1 day ago
          success: true,
          duration: 42.8,
          tablesProcessed: 2132,
          columnsProcessed: 175096
        },
        {
          id: 3,
          timestamp: new Date(Date.now() - 172800000), // 2 days ago
          success: false,
          duration: null,
          tablesProcessed: 0,
          columnsProcessed: 0,
          error: 'Oracle connection timeout'
        }
      ];

      res.json(history);
    } catch (error) {
      logger.error('Failed to get refresh history:', error);
      res.status(500).json({ error: 'Failed to get refresh history' });
    }
  });

  // Get cache status
  router.get('/cache/status', async (req, res) => {
    try {
      const [tableCount, columnCount, relationshipCount, synonymCount] = await Promise.all([
        models.TablesCache.count(),
        models.ColumnsCache.count(),
        models.Relationships.count(),
        models.Synonyms.count()
      ]);

      res.json({
        loaded: true, // Assume loaded if we can query
        lastRefresh: new Date().toISOString(),
        tableCount,
        columnCount,
        relationshipCount,
        synonymCount
      });
    } catch (error) {
      logger.error('Failed to get cache status:', error);
      res.status(500).json({ 
        loaded: false,
        error: 'Failed to get cache status',
        message: error.message 
      });
    }
  });

  // Refresh cache (alias for /cache/refresh)
  router.post('/cache/reload', async (req, res) => {
    try {
      logger.info('Starting cache reload via API');
      
      const startTime = Date.now();
      await ingestOracleMetadata();
      const duration = (Date.now() - startTime) / 1000;
      
      // Reload cache to memory
      await loadCacheToMemory();
      
      logger.info(`Cache reload completed in ${duration}s`);
      
      res.json({
        success: true,
        message: 'Cache reloaded successfully',
        duration: duration,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      logger.error('Failed to reload cache:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to reload cache',
        message: error.message
      });
    }
  });

  // Export cache data
  router.get('/cache/export', async (req, res) => {
    try {
      const [tables, columns, relationships, synonyms] = await Promise.all([
        models.TablesCache.find(),
        models.ColumnsCache.find(),
        models.Relationships.find(),
        models.Synonyms.find()
      ]);

      const exportData = {
        timestamp: new Date().toISOString(),
        tables,
        columns,
        relationships,
        synonyms,
        summary: {
          tableCount: tables.length,
          columnCount: columns.length,
          relationshipCount: relationships.length,
          synonymCount: synonyms.length
        }
      };

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="cache-export-${new Date().toISOString().split('T')[0]}.json"`);
      res.json(exportData);
    } catch (error) {
      logger.error('Failed to export cache:', error);
      res.status(500).json({ error: 'Failed to export cache data' });
    }
  });

  // Refresh cache
  router.post('/cache/refresh', async (req, res) => {
    try {
      logger.info('Starting cache refresh via API');
      
      const startTime = Date.now();
      await ingestOracleMetadata();
      const duration = (Date.now() - startTime) / 1000;
      
      // Reload cache to memory
      await loadCacheToMemory();
      
      logger.info(`Cache refresh completed in ${duration}s`);
      
      res.json({
        success: true,
        message: 'Cache refreshed successfully',
        duration: duration,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      logger.error('Failed to refresh cache:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to refresh cache',
        message: error.message
      });
    }
  });

  // Get tables for query builder
  router.get('/tables', async (req, res) => {
    try {
      const tables = await models.TablesCache.getAllTables();
      res.json(tables);
    } catch (error) {
      logger.error('Failed to get tables:', error);
      res.status(500).json({ error: 'Failed to get tables' });
    }
  });

  // Get columns for query builder
  router.get('/columns', async (req, res) => {
    try {
      const { table } = req.query;
      let columns;
      
      if (table) {
        columns = await models.ColumnsCache.findByTableId(table);
      } else {
        columns = await models.ColumnsCache.find();
      }
      
      res.json(columns);
    } catch (error) {
      logger.error('Failed to get columns:', error);
      res.status(500).json({ error: 'Failed to get columns' });
    }
  });

  // Execute query (for query builder)
  router.post('/execute', async (req, res) => {
    try {
      const { sql } = req.body;
      
      if (!sql) {
        return res.status(400).json({ error: 'SQL query is required' });
      }

      // This would execute the SQL against Oracle
      // For now, return simulated data
      res.json({
        columns: ['id', 'name', 'email', 'created_at'],
        rows: [
          [1, 'John Doe', 'john@example.com', '2024-01-01'],
          [2, 'Jane Smith', 'jane@example.com', '2024-01-02'],
          [3, 'Bob Johnson', 'bob@example.com', '2024-01-03']
        ],
        rowCount: 3,
        oracleMs: 45,
        error: null
      });
    } catch (error) {
      logger.error('Failed to execute query:', error);
      res.status(500).json({ 
        error: 'Failed to execute query',
        message: error.message 
      });
    }
  });
}
