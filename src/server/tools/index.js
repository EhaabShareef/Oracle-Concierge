import { resolveBestTable, resolveBestColumn } from '../../cache/cacheService.js';
import { buildAst } from '../../ast/buildAst.js';
import { astToSQL, validateSQL } from '../../sqlgen/oracleGen.js';
import { withOra } from '../../db/oracle.js';
import { detectIntent } from '../../nlp/intent.js';
import { models } from '../../orm/models.js';
import { logger } from '../app.js';

/**
 * LLM Tools - Wrappers around existing Query Concierge functionality
 * These tools allow the LLM to interact with the database schema and execute queries
 */

/**
 * Tool: Schema Search
 * Allows LLM to search for tables and columns based on natural language queries
 */
export async function schemaSearch(args) {
  try {
    logger.debug('LLM Tool: schemaSearch called with:', args);
    
    // Handle both string and object inputs
    const searchText = typeof args === 'string' ? args : (args.table || args.column || args.text || '');
    const tableId = typeof args === 'object' ? (args.tableId || null) : null;
    
    // Search for tables
    const tables = resolveBestTable(searchText);
    
    // Search for columns if tableId is provided or if we found tables
    let columns = [];
    if (tableId) {
      columns = resolveBestColumn(searchText, tableId);
    } else if (tables.length > 0) {
      // Try to find columns for the best matching table
      columns = resolveBestColumn(searchText, tables[0].id);
    }
    
    const result = {
      tables: tables.slice(0, 5), // Limit to top 5 results
      columns: columns.slice(0, 10), // Limit to top 10 results
      searchText,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: schemaSearch result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: schemaSearch error:', error);
    throw new Error(`Schema search failed: ${error.message}`);
  }
}

/**
 * Tool: Plan SQL
 * Allows LLM to convert natural language to SQL using existing AST builder
 */
export async function planSQL(args) {
  try {
    logger.debug('LLM Tool: planSQL called with:', args);
    logger.debug('LLM Tool: planSQL args type:', typeof args);
    logger.debug('LLM Tool: planSQL args constructor:', args?.constructor?.name);
    
    // Extract text from args (could be string or object)
    const text = typeof args === 'string' ? args : (args.text || args.query || '');
    if (!text) {
      throw new Error('No text provided for SQL planning');
    }
    
    logger.debug('LLM Tool: planSQL extracted text:', text);
    logger.debug('LLM Tool: planSQL text type:', typeof text);
    
    // Detect intent using existing NLP (ensure text is a string)
    const intent = detectIntent(String(text));
    logger.debug('LLM Tool: detected intent:', intent);
    
    // Build AST using existing builder (ensure text is a string)
    const ast = await buildAst(String(text), intent);
    logger.debug('LLM Tool: built AST:', ast);
    
    // Convert AST to SQL using existing generator
    const { sql, binds } = astToSQL(ast);
    logger.debug('LLM Tool: generated SQL:', sql);
    
    // Validate SQL using existing validator
    validateSQL(sql);
    
    const result = {
      ast,
      sql,
      binds,
      intent,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: planSQL result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: planSQL error:', error);
    throw new Error(`SQL planning failed: ${error.message}`);
  }
}

/**
 * Tool: Execute SQL
 * Allows LLM to execute read-only SQL queries against Oracle
 */
export async function executeSQL({ sql, binds = [] }) {
  try {
    logger.debug('LLM Tool: executeSQL called with:', { sql, binds });
    
    // Validate SQL is read-only (existing validation)
    validateSQL(sql);
    
    // Add safety limits for large result sets
    let safeSQL = sql;
    if (!sql.toLowerCase().includes('rownum') && !sql.toLowerCase().includes('limit')) {
      safeSQL = `SELECT * FROM (${sql}) WHERE ROWNUM <= 100`;
    }
    
    // Execute query using existing Oracle wrapper
    const result = await withOra(conn => 
      conn.execute(safeSQL, binds, { 
        outFormat: 4002,
        maxRows: 100 // Additional safety limit
      })
    );
    
    const queryResult = {
      rows: result.rows || [],
      rowCount: result.rows ? result.rows.length : 0,
      sql: safeSQL,
      originalSQL: sql,
      binds,
      timestamp: new Date().toISOString(),
      truncated: safeSQL !== sql
    };
    
    logger.debug('LLM Tool: executeSQL result:', queryResult);
    return queryResult;
    
  } catch (error) {
    logger.error('LLM Tool: executeSQL error:', error);
    
    // Provide more helpful error messages for common issues
    let errorMessage = error.message;
    if (error.message.includes('ORA-00942')) {
      errorMessage = 'Table or view does not exist. Please check the table name.';
    } else if (error.message.includes('ORA-00904')) {
      errorMessage = 'Invalid column name. Please check the column names.';
    } else if (error.message.includes('ORA-00933')) {
      errorMessage = 'SQL command not properly ended. Please check the SQL syntax.';
    }
    
    throw new Error(`SQL execution failed: ${errorMessage}`);
  }
}

/**
 * Tool: Get Table Information
 * Provides detailed information about a specific table
 */
export async function getTableInfo(tableId) {
  try {
    logger.debug('LLM Tool: getTableInfo called with:', tableId);
    
    // Get table from cache
    const table = await models.TablesCache.findById(tableId);
    if (!table) {
      throw new Error(`Table ${tableId} not found`);
    }
    
    // Get columns for the table
    const columns = await models.ColumnsCache.find({ table_id: tableId });
    
    // Get synonyms for the table
    const synonyms = await models.Synonyms.findByTarget('table', tableId);
    
    // Get relationships involving this table
    const relationships = await models.Relationships.findByTable(tableId);
    
    const result = {
      table,
      columns,
      synonyms,
      relationships,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: getTableInfo result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: getTableInfo error:', error);
    throw new Error(`Table info retrieval failed: ${error.message}`);
  }
}

/**
 * Tool: Get Column Information
 * Provides detailed information about a specific column
 */
export async function getColumnInfo(columnId) {
  try {
    logger.debug('LLM Tool: getColumnInfo called with:', columnId);
    
    // Get column from cache
    const column = await models.ColumnsCache.findById(columnId);
    if (!column) {
      throw new Error(`Column ${columnId} not found`);
    }
    
    // Get table information
    const table = await models.TablesCache.findById(column.table_id);
    
    // Get synonyms for the column
    const synonyms = await models.Synonyms.findByTarget('column', columnId);
    
    // Get relationships involving this column
    const relationships = await models.Relationships.findByColumn(columnId);
    
    const result = {
      column,
      table,
      synonyms,
      relationships,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: getColumnInfo result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: getColumnInfo error:', error);
    throw new Error(`Column info retrieval failed: ${error.message}`);
  }
}

/**
 * Tool: Search Relationships
 * Finds relationships between tables and columns
 */
export async function searchRelationships(query) {
  try {
    logger.debug('LLM Tool: searchRelationships called with:', query);
    
    const { leftTable, rightTable, leftColumn, rightColumn } = query;
    
    let relationships = [];
    
    if (leftTable && rightTable) {
      // Search by table pairs
      relationships = await models.Relationships.find({
        left_table_id: leftTable,
        right_table_id: rightTable
      });
    } else if (leftColumn && rightColumn) {
      // Search by column pairs
      relationships = await models.Relationships.find({
        left_column: leftColumn,
        right_column: rightColumn
      });
    } else if (leftTable) {
      // Search by single table
      relationships = await models.Relationships.findByTable(leftTable);
    } else {
      // Get all relationships
      relationships = await models.Relationships.getAllRelationships();
    }
    
    const result = {
      relationships: relationships.slice(0, 20), // Limit results
      query,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: searchRelationships result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: searchRelationships error:', error);
    throw new Error(`Relationship search failed: ${error.message}`);
  }
}

/**
 * Tool: Get Learning Insights
 * Provides insights from the learning system
 */
export async function getLearningInsights(days = 7) {
  try {
    logger.debug('LLM Tool: getLearningInsights called with days:', days);
    
    // Get recent chat logs
    const recentChats = await models.ChatLogs.find({}, {
      orderBy: 'ts DESC',
      limit: 100
    });
    
    // Get popular synonyms
    const popularSynonyms = await models.Synonyms.getAllSynonyms();
    
    // Get query templates
    const templates = await models.QueryTemplates.getAllTemplates();
    
    // Calculate basic statistics
    const stats = {
      totalQueries: recentChats.length,
      uniqueIntents: [...new Set(recentChats.map(c => c.intent))],
      avgExecutionTime: recentChats.reduce((sum, c) => sum + (c.oracle_ms || 0), 0) / recentChats.length,
      totalSynonyms: popularSynonyms.length,
      totalTemplates: templates.length
    };
    
    const result = {
      stats,
      recentChats: recentChats.slice(0, 10), // Recent queries
      popularSynonyms: popularSynonyms.slice(0, 20), // Top synonyms
      templates: templates.slice(0, 10), // Top templates
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: getLearningInsights result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: getLearningInsights error:', error);
    throw new Error(`Learning insights retrieval failed: ${error.message}`);
  }
}

/**
 * Tool: Validate Query Result
 * Validates that a query result makes sense for the given intent
 */
export async function validateQueryResult({ intent, sql, rowCount, executionTime }) {
  try {
    logger.debug('LLM Tool: validateQueryResult called with:', { intent, sql, rowCount, executionTime });
    
    const validation = {
      isValid: true,
      warnings: [],
      errors: [],
      score: 1.0
    };
    
    // Check execution time
    if (executionTime > 5000) {
      validation.warnings.push('Query execution time is high (>5s)');
      validation.score -= 0.1;
    }
    
    // Check result size based on intent
    switch (intent) {
      case 'find_table':
        if (rowCount === 0) {
          validation.errors.push('No tables found - this might indicate incorrect table selection');
          validation.isValid = false;
          validation.score -= 0.5;
        }
        break;
        
      case 'find_columns':
        if (rowCount === 0) {
          validation.errors.push('No columns found - table might not exist or be accessible');
          validation.isValid = false;
          validation.score -= 0.5;
        }
        break;
        
      case 'run_select':
        if (rowCount === 0) {
          validation.warnings.push('Query returned no results - data might not exist or filters too restrictive');
          validation.score -= 0.2;
        } else if (rowCount > 10000) {
          validation.warnings.push('Large result set - consider adding filters or LIMIT clause');
          validation.score -= 0.1;
        }
        break;
    }
    
    // Check for suspicious SQL patterns
    if (sql.toLowerCase().includes('drop') || sql.toLowerCase().includes('delete') || sql.toLowerCase().includes('update')) {
      validation.errors.push('Query contains write operations - only SELECT queries are allowed');
      validation.isValid = false;
      validation.score = 0;
    }
    
    validation.score = Math.max(0, Math.min(1, validation.score));
    
    const result = {
      validation,
      intent,
      rowCount,
      executionTime,
      timestamp: new Date().toISOString()
    };
    
    logger.debug('LLM Tool: validateQueryResult result:', result);
    return result;
    
  } catch (error) {
    logger.error('LLM Tool: validateQueryResult error:', error);
    throw new Error(`Query validation failed: ${error.message}`);
  }
}

// Export all tools as a single object
export default {
  schemaSearch,
  planSQL,
  executeSQL,
  getTableInfo,
  getColumnInfo,
  searchRelationships,
  getLearningInsights,
  validateQueryResult
};
