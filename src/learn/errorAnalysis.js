import { models } from '../orm/models.js';
import { logger } from '../server/app.js';

/**
 * Error Analysis and Correction System
 * Categorizes errors and suggests automatic corrections
 */

/**
 * Analyze recent errors
 */
export async function analyzeErrors(days = 7) {
  try {
    logger.info(`Analyzing errors from last ${days} days...`);

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    // Get error queries from chat logs
    const [errors] = await models.ChatLogs.orm.query(`
      SELECT id, ts, user_text, intent, sql_preview
      FROM chat_logs
      WHERE ts >= $1 AND (intent = 'error' OR row_count IS NULL)
      ORDER BY ts DESC
    `, [cutoffDate]);

    if (!errors || errors.length === 0) {
      logger.info('No errors found - system is working well!');
      return { 
        errorCategories: {},
        totalErrors: 0,
        suggestions: []
      };
    }

    logger.info(`Analyzing ${errors.length} errors...`);

    // Categorize errors
    const errorCategories = categorizeErrors(errors);

    // Generate suggestions
    const suggestions = generateSuggestions(errorCategories);

    logger.info(`Categorized ${errors.length} errors into ${Object.keys(errorCategories).length} categories`);

    return {
      errorCategories,
      totalErrors: errors.length,
      suggestions,
      analyzedPeriod: days
    };

  } catch (error) {
    logger.error('Error analyzing errors:', error);
    return { errorCategories: {}, totalErrors: 0, suggestions: [], error: error.message };
  }
}

/**
 * Categorize errors by type
 */
function categorizeErrors(errors) {
  const categories = {
    tableNotFound: [],
    columnNotFound: [],
    syntaxError: [],
    permissionDenied: [],
    timeout: [],
    noResults: [],
    unknown: []
  };

  for (const error of errors) {
    const category = detectErrorCategory(error);
    categories[category].push(error);
  }

  return categories;
}

/**
 * Detect error category from query
 */
function detectErrorCategory(error) {
  const text = error.user_text.toLowerCase();
  const sql = error.sql_preview?.toLowerCase() || '';

  // Table not found
  if (text.includes('table') && text.includes('not found')) {
    return 'tableNotFound';
  }

  // Column not found
  if (text.includes('column') && text.includes('not found')) {
    return 'columnNotFound';
  }

  // Syntax error
  if (sql.includes('syntax') || text.includes('invalid')) {
    return 'syntaxError';
  }

  // Permission denied
  if (text.includes('permission') || text.includes('access denied')) {
    return 'permissionDenied';
  }

  // Timeout
  if (text.includes('timeout') || text.includes('timed out')) {
    return 'timeout';
  }

  // No results (not technically an error, but worth tracking)
  if (error.row_count === 0) {
    return 'noResults';
  }

  return 'unknown';
}

/**
 * Generate correction suggestions
 */
function generateSuggestions(errorCategories) {
  const suggestions = [];

  // Table not found suggestions
  if (errorCategories.tableNotFound.length >= 3) {
    suggestions.push({
      category: 'tableNotFound',
      priority: 'high',
      suggestion: 'Multiple table not found errors detected',
      action: 'Improve table name resolution or add synonyms',
      affectedQueries: errorCategories.tableNotFound.length,
      examples: errorCategories.tableNotFound.slice(0, 3).map(e => e.user_text)
    });
  }

  // Column not found suggestions
  if (errorCategories.columnNotFound.length >= 3) {
    suggestions.push({
      category: 'columnNotFound',
      priority: 'high',
      suggestion: 'Multiple column not found errors detected',
      action: 'Verify column names in schema cache or add synonyms',
      affectedQueries: errorCategories.columnNotFound.length,
      examples: errorCategories.columnNotFound.slice(0, 3).map(e => e.user_text)
    });
  }

  // Syntax errors
  if (errorCategories.syntaxError.length >= 3) {
    suggestions.push({
      category: 'syntaxError',
      priority: 'medium',
      suggestion: 'Multiple SQL syntax errors detected',
      action: 'Review SQL generation logic or query templates',
      affectedQueries: errorCategories.syntaxError.length,
      examples: errorCategories.syntaxError.slice(0, 3).map(e => e.sql_preview)
    });
  }

  // Permission errors
  if (errorCategories.permissionDenied.length >= 1) {
    suggestions.push({
      category: 'permissionDenied',
      priority: 'critical',
      suggestion: 'Database permission issues detected',
      action: 'Check Oracle user permissions and grants',
      affectedQueries: errorCategories.permissionDenied.length,
      examples: errorCategories.permissionDenied.slice(0, 3).map(e => e.user_text)
    });
  }

  // Timeout errors
  if (errorCategories.timeout.length >= 3) {
    suggestions.push({
      category: 'timeout',
      priority: 'medium',
      suggestion: 'Multiple query timeouts detected',
      action: 'Optimize slow queries or increase timeout limit',
      affectedQueries: errorCategories.timeout.length,
      examples: errorCategories.timeout.slice(0, 3).map(e => e.user_text)
    });
  }

  // No results (common issue)
  if (errorCategories.noResults.length >= 5) {
    suggestions.push({
      category: 'noResults',
      priority: 'low',
      suggestion: 'Many queries returning no results',
      action: 'Review query logic or suggest alternative search terms',
      affectedQueries: errorCategories.noResults.length,
      examples: errorCategories.noResults.slice(0, 3).map(e => e.user_text)
    });
  }

  return suggestions;
}

/**
 * Get error statistics
 */
export async function getErrorStats(days = 7) {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const [stats] = await models.ChatLogs.orm.query(`
      SELECT 
        COUNT(*) as total_queries,
        SUM(CASE WHEN intent = 'error' THEN 1 ELSE 0 END) as error_count,
        SUM(CASE WHEN row_count = 0 THEN 1 ELSE 0 END) as no_results_count,
        SUM(CASE WHEN row_count > 0 THEN 1 ELSE 0 END) as success_count
      FROM chat_logs
      WHERE ts >= $1
    `, [cutoffDate]);

    const totalQueries = parseInt(stats[0]?.total_queries) || 0;
    const errorCount = parseInt(stats[0]?.error_count) || 0;
    const successCount = parseInt(stats[0]?.success_count) || 0;

    return {
      totalQueries,
      errorCount,
      successCount,
      errorRate: totalQueries > 0 ? errorCount / totalQueries : 0,
      successRate: totalQueries > 0 ? successCount / totalQueries : 0
    };

  } catch (error) {
    logger.error('Error getting error stats:', error);
    return {
      totalQueries: 0,
      errorCount: 0,
      successCount: 0,
      errorRate: 0,
      successRate: 0
    };
  }
}

export default {
  analyzeErrors,
  getErrorStats
};
