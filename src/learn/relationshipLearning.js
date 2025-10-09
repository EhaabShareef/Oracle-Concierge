import { models } from '../orm/models.js';
import { logger } from '../server/app.js';

/**
 * Relationship Learning System
 * Discovers table relationships from actual query patterns
 */

/**
 * Learn relationships from query history
 */
export async function learnRelationshipsFromQueries(days = 30) {
  try {
    logger.info(`Learning relationships from queries (last ${days} days)...`);

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    // Get queries with JOINs
    const [queries] = await models.ChatLogs.orm.query(`
      SELECT user_text, sql_preview, row_count
      FROM chat_logs
      WHERE ts >= $1 
        AND sql_preview IS NOT NULL 
        AND sql_preview LIKE '%JOIN%'
        AND row_count > 0
    `, [cutoffDate]);

    if (!queries || queries.length === 0) {
      logger.info('No JOIN queries found for relationship learning');
      return { relationships: [], message: 'No JOIN queries found yet' };
    }

    logger.info(`Analyzing ${queries.length} JOIN queries...`);

    const discoveredRelationships = [];

    for (const query of queries) {
      const relationships = extractRelationships(query.sql_preview);
      
      for (const rel of relationships) {
        await storeDiscoveredRelationship(rel, query.user_text);
        discoveredRelationships.push(rel);
      }
    }

    logger.info(`Discovered ${discoveredRelationships.length} relationships`);

    return {
      relationships: discoveredRelationships,
      totalQueries: queries.length,
      relationshipsFound: discoveredRelationships.length
    };

  } catch (error) {
    logger.error('Error learning relationships:', error);
    return { relationships: [], error: error.message };
  }
}

/**
 * Extract relationships from SQL JOIN clauses
 */
function extractRelationships(sql) {
  const relationships = [];

  // Pattern: table1 JOIN table2 ON table1.col = table2.col
  const joinPattern = /(\w+)\s+(?:INNER\s+|LEFT\s+|RIGHT\s+)?JOIN\s+(\w+)\s+ON\s+(\w+)\.(\w+)\s*=\s*(\w+)\.(\w+)/gi;

  let match;
  while ((match = joinPattern.exec(sql)) !== null) {
    const leftTable = match[1];
    const rightTable = match[2];
    const leftTableAlias = match[3];
    const leftColumn = match[4];
    const rightTableAlias = match[5];
    const rightColumn = match[6];

    // Determine which alias corresponds to which table
    // (This is simplified - in production you'd parse the full FROM clause)
    relationships.push({
      leftTable: leftTableAlias === leftTable.toLowerCase() ? leftTable : rightTable,
      rightTable: rightTableAlias === rightTable.toLowerCase() ? rightTable : leftTable,
      leftColumn,
      rightColumn,
      source: 'usage_pattern'
    });
  }

  return relationships;
}

/**
 * Store discovered relationship
 */
async function storeDiscoveredRelationship(rel, userQuery) {
  try {
    // Check if relationship already exists
    const existing = await models.Relationships.findByTables(
      `OPERA.${rel.leftTable}`,
      `OPERA.${rel.rightTable}`
    );

    if (existing && existing.length > 0) {
      // Relationship exists, could update confidence/frequency
      logger.debug(`Relationship already known: ${rel.leftTable} ↔ ${rel.rightTable}`);
      return;
    }

    // Create new relationship
    await models.Relationships.createRelationship(
      `OPERA.${rel.leftTable}`,
      `OPERA.${rel.rightTable}`,
      rel.leftColumn,
      rel.rightColumn,
      'usage_pattern',
      0.7 // Medium confidence from usage
    );

    logger.info(`Learned new relationship: ${rel.leftTable}.${rel.leftColumn} ↔ ${rel.rightTable}.${rel.rightColumn}`);

  } catch (error) {
    logger.error('Error storing relationship:', error);
  }
}

/**
 * Get discovered relationships
 */
export async function getDiscoveredRelationships() {
  try {
    const [relationships] = await models.Relationships.orm.query(`
      SELECT * FROM relationships 
      WHERE source = 'usage_pattern'
      ORDER BY confidence DESC
    `);

    return relationships || [];

  } catch (error) {
    logger.error('Error getting discovered relationships:', error);
    return [];
  }
}

export default {
  learnRelationshipsFromQueries,
  getDiscoveredRelationships
};
