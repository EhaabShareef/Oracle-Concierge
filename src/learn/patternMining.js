import { models } from '../orm/models.js';
import { logger } from '../server/app.js';

/**
 * Query Pattern Mining System
 * Discovers common query structures and creates optimized templates
 */

/**
 * Mine patterns from chat logs
 */
export async function mineQueryPatterns(days = 30) {
  try {
    logger.info(`Mining query patterns from last ${days} days...`);

    // Get successful queries from chat logs
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.setDate() - days);

    const [queries] = await models.ChatLogs.orm.query(`
      SELECT user_text, intent, ast_json, sql_preview, row_count, oracle_ms
      FROM chat_logs
      WHERE ts >= $1 AND intent != 'error' AND row_count > 0
      ORDER BY ts DESC
    `, [cutoffDate]);

    if (!queries || queries.length === 0) {
      logger.info('No queries found for pattern mining');
      return { patterns: [], message: 'Not enough data yet' };
    }

    logger.info(`Analyzing ${queries.length} successful queries...`);

    // Group by intent and structure
    const patterns = groupByPattern(queries);

    // Identify frequent patterns
    const frequentPatterns = patterns.filter(p => p.frequency >= 3);

    logger.info(`Found ${frequentPatterns.length} frequent patterns`);

    // Save as templates
    for (const pattern of frequentPatterns) {
      await savePattern(pattern);
    }

    return {
      patterns: frequentPatterns,
      totalAnalyzed: queries.length,
      patternsFound: frequentPatterns.length
    };

  } catch (error) {
    logger.error('Error mining query patterns:', error);
    return { patterns: [], error: error.message };
  }
}

/**
 * Group queries by pattern
 */
function groupByPattern(queries) {
  const patternMap = new Map();

  for (const query of queries) {
    const pattern = extractPattern(query);
    const key = pattern.signature;

    if (patternMap.has(key)) {
      const existing = patternMap.get(key);
      existing.frequency++;
      existing.examples.push(query.user_text);
      existing.avgExecutionTime = (existing.avgExecutionTime * (existing.frequency - 1) + (query.oracle_ms || 0)) / existing.frequency;
    } else {
      patternMap.set(key, {
        signature: key,
        intent: query.intent,
        pattern: pattern,
        frequency: 1,
        examples: [query.user_text],
        avgExecutionTime: query.oracle_ms || 0,
        successRate: 1.0
      });
    }
  }

  return Array.from(patternMap.values()).sort((a, b) => b.frequency - a.frequency);
}

/**
 * Extract pattern signature from query
 */
function extractPattern(query) {
  const intent = query.intent;
  let signature = intent;

  // Try to extract table names from SQL
  if (query.sql_preview) {
    const tableMatches = query.sql_preview.match(/FROM\s+([A-Z_]+)/gi);
    if (tableMatches) {
      const tables = tableMatches.map(m => m.replace(/FROM\s+/i, ''));
      signature += '_' + tables.join('_');
    }

    // Check for common patterns
    if (query.sql_preview.includes('WHERE')) signature += '_filtered';
    if (query.sql_preview.includes('JOIN')) signature += '_joined';
    if (query.sql_preview.includes('GROUP BY')) signature += '_grouped';
    if (query.sql_preview.includes('ORDER BY')) signature += '_sorted';
  }

  return {
    signature,
    intent,
    hasFilter: query.sql_preview?.includes('WHERE'),
    hasJoin: query.sql_preview?.includes('JOIN'),
    hasGrouping: query.sql_preview?.includes('GROUP BY'),
    hasSorting: query.sql_preview?.includes('ORDER BY')
  };
}

/**
 * Save pattern as template
 */
async function savePattern(pattern) {
  try {
    const templateName = `pattern_${pattern.signature}`;
    
    await models.QueryTemplates.upsertTemplate(templateName, {
      intent: pattern.intent,
      pattern: pattern.pattern,
      frequency: pattern.frequency,
      avgExecutionTime: pattern.avgExecutionTime,
      examples: pattern.examples.slice(0, 5), // Keep top 5 examples
      successRate: pattern.successRate
    });

    logger.debug(`Saved pattern template: ${templateName} (frequency: ${pattern.frequency})`);

  } catch (error) {
    logger.error('Error saving pattern:', error);
  }
}

/**
 * Get discovered patterns
 */
export async function getDiscoveredPatterns() {
  try {
    const templates = await models.QueryTemplates.getAllTemplates();
    
    return templates
      .filter(t => t.template_name.startsWith('pattern_'))
      .map(t => ({
        name: t.template_name,
        ...t.ast_json
      }))
      .sort((a, b) => (b.frequency || 0) - (a.frequency || 0));

  } catch (error) {
    logger.error('Error getting discovered patterns:', error);
    return [];
  }
}

export default {
  mineQueryPatterns,
  getDiscoveredPatterns
};
