import { models } from '../orm/models.js';
import { logger } from '../server/app.js';
import { loadCacheToMemory } from '../cache/cacheService.js';

/**
 * Business Terminology Learning System
 * Automatically learns OPERA-specific vocabulary from successful interactions
 */

// OPERA Hotel Management Domain Vocabulary
const OPERA_DOMAIN_TERMS = {
  // Guest-related terms
  guest: ['customer', 'client', 'patron', 'visitor', 'traveler'],
  guests: ['customers', 'clients', 'patrons', 'visitors', 'travelers'],
  
  // Reservation-related terms
  reservation: ['booking', 'res', 'resv', 'appointment'],
  reservations: ['bookings', 'res', 'resvs'],
  
  // Room-related terms
  room: ['accommodation', 'unit', 'space'],
  rooms: ['accommodations', 'units', 'inventory'],
  
  // Financial terms
  payment: ['charge', 'transaction', 'billing'],
  payments: ['charges', 'transactions', 'billings'],
  folio: ['bill', 'invoice', 'statement', 'account'],
  
  // Operational terms
  'check-in': ['arrival', 'checkin', 'check in'],
  'check-out': ['departure', 'checkout', 'check out'],
  housekeeping: ['cleaning', 'maintenance', 'room service'],
  
  // Status terms
  available: ['vacant', 'free', 'open', 'ready'],
  occupied: ['taken', 'booked', 'reserved', 'in-use'],
  
  // Property terms
  hotel: ['property', 'resort', 'establishment'],
  rate: ['price', 'cost', 'tariff', 'fee']
};

/**
 * Extract business terms from successful LLM interaction
 */
export async function learnFromSuccessfulQuery({
  userQuery,
  llmResponse,
  toolResults,
  qualityScore
}) {
  try {
    // Only learn from high-quality responses
    if (qualityScore < 0.7) {
      logger.debug('Skipping term learning - quality score too low:', qualityScore);
      return;
    }

    // Extract terms from user query
    const userTerms = extractBusinessTerms(userQuery);
    
    // Find which tables/columns were successfully resolved
    const resolvedEntities = extractResolvedEntities(toolResults);
    
    // Create synonym mappings
    const newSynonyms = [];
    
    for (const term of userTerms) {
      for (const entity of resolvedEntities) {
        // Check if this is a valid mapping
        if (isValidMapping(term, entity)) {
          newSynonyms.push({
            term,
            entity,
            confidence: calculateConfidence(term, entity, userQuery, llmResponse)
          });
        }
      }
    }

    // Store learned synonyms
    for (const synonym of newSynonyms) {
      await storeSynonym(synonym);
    }

    if (newSynonyms.length > 0) {
      logger.info(`Learned ${newSynonyms.length} new business terms from successful query`);
      
      // Refresh cache to include new synonyms
      await loadCacheToMemory();
    }

  } catch (error) {
    logger.error('Error learning from successful query:', error);
  }
}

/**
 * Extract business terms from user query
 */
function extractBusinessTerms(query) {
  const terms = [];
  const queryLower = query.toLowerCase();
  
  // Extract known OPERA domain terms
  for (const [canonical, synonyms] of Object.entries(OPERA_DOMAIN_TERMS)) {
    for (const synonym of synonyms) {
      if (queryLower.includes(synonym)) {
        terms.push({
          text: synonym,
          canonical: canonical,
          type: 'domain_term'
        });
      }
    }
  }

  // Extract potential table/column references
  const words = query.split(/\s+/);
  for (const word of words) {
    const cleanWord = word.toLowerCase().replace(/[^a-z0-9_]/g, '');
    
    // Skip common words and very short words
    if (cleanWord.length > 3 && !isCommonWord(cleanWord)) {
      terms.push({
        text: cleanWord,
        canonical: null,
        type: 'potential_entity'
      });
    }
  }

  return terms;
}

/**
 * Extract resolved entities from tool results
 */
function extractResolvedEntities(toolResults) {
  const entities = [];

  for (const result of toolResults) {
    if (!result.success) continue;

    // Extract from schema search
    if (result.tool === 'schemaSearch') {
      if (result.result.tables) {
        result.result.tables.forEach(table => {
          entities.push({
            type: 'table',
            id: table.id,
            name: table.table_name,
            owner: table.owner
          });
        });
      }
      
      if (result.result.columns) {
        result.result.columns.forEach(column => {
          entities.push({
            type: 'column',
            id: column.id,
            name: column.column_name,
            tableId: column.table_id
          });
        });
      }
    }

    // Extract from table info
    if (result.tool === 'getTableInfo' && result.result.table) {
      entities.push({
        type: 'table',
        id: result.result.table.id,
        name: result.result.table.table_name,
        owner: result.result.table.owner
      });
    }

    // Extract from column info
    if (result.tool === 'getColumnInfo' && result.result.column) {
      entities.push({
        type: 'column',
        id: result.result.column.id,
        name: result.result.column.column_name,
        tableId: result.result.column.table_id
      });
    }
  }

  return entities;
}

/**
 * Check if term-to-entity mapping is valid
 */
function isValidMapping(term, entity) {
  const termText = term.text.toLowerCase();
  const entityName = entity.name.toLowerCase();

  // Direct match
  if (termText === entityName) return true;

  // Partial match (term is part of entity name)
  if (entityName.includes(termText) || termText.includes(entityName)) return true;

  // Semantic match (check domain terms)
  if (term.canonical) {
    const canonical = term.canonical.toLowerCase();
    if (entityName.includes(canonical)) return true;
  }

  // Check if term is a known synonym for this entity type
  if (term.type === 'domain_term') {
    // Guest-related entities
    if (term.canonical === 'guest' && entityName.includes('guest')) return true;
    if (term.canonical === 'guest' && entityName.includes('name')) return true;
    
    // Reservation-related entities
    if (term.canonical === 'reservation' && entityName.includes('reservation')) return true;
    if (term.canonical === 'reservation' && entityName.includes('resv')) return true;
    
    // Room-related entities
    if (term.canonical === 'room' && entityName.includes('room')) return true;
    
    // Financial entities
    if (term.canonical === 'payment' && entityName.includes('payment')) return true;
    if (term.canonical === 'folio' && entityName.includes('folio')) return true;
  }

  return false;
}

/**
 * Calculate confidence score for synonym mapping
 */
function calculateConfidence(term, entity, query, response) {
  let confidence = 0.5; // Base confidence

  const termText = term.text.toLowerCase();
  const entityName = entity.name.toLowerCase();

  // Boost for exact match
  if (termText === entityName) {
    confidence += 0.4;
  }

  // Boost for partial match
  else if (entityName.includes(termText)) {
    confidence += 0.3;
  }

  // Boost for domain term
  if (term.type === 'domain_term') {
    confidence += 0.2;
  }

  // Boost if entity is operational (high priority)
  if (entity.type === 'table' && entity.name.match(/RESERVATION|NAME|FOLIO|GUEST/i)) {
    confidence += 0.1;
  }

  // Penalize if term is very generic
  if (termText.length <= 4) {
    confidence -= 0.2;
  }

  return Math.max(0.1, Math.min(1.0, confidence));
}

/**
 * Store learned synonym
 */
async function storeSynonym(synonym) {
  try {
    const targetKind = synonym.entity.type; // 'table' or 'column'
    const targetId = synonym.entity.id;
    const alias = synonym.term.text.toLowerCase();
    const weight = synonym.confidence;

    // Check if synonym already exists
    const existing = await models.Synonyms.findOne({
      target_kind: targetKind,
      target_id: targetId,
      alias: alias
    });

    if (existing) {
      // Update weight (increase if already exists - reinforcement)
      const newWeight = Math.min(2.0, existing.weight + (weight * 0.5));
      await models.Synonyms.update(
        { weight: newWeight },
        { id: existing.id }
      );
      
      logger.debug(`Reinforced synonym: ${alias} → ${targetId} (weight: ${newWeight.toFixed(2)})`);
    } else {
      // Create new synonym
      await models.Synonyms.create({
        target_kind: targetKind,
        target_id: targetId,
        alias: alias,
        weight: weight
      });
      
      logger.info(`Learned new synonym: ${alias} → ${targetId} (confidence: ${weight.toFixed(2)})`);
    }

  } catch (error) {
    logger.error('Error storing synonym:', error);
  }
}

/**
 * Check if word is a common word (should not be learned as synonym)
 */
function isCommonWord(word) {
  const commonWords = [
    'the', 'and', 'or', 'where', 'from', 'select', 'show', 'list', 'get', 'find',
    'with', 'order', 'by', 'limit', 'group', 'having', 'join', 'on', 'as', 'in',
    'like', 'between', 'not', 'null', 'is', 'are', 'was', 'were', 'have', 'has',
    'what', 'when', 'which', 'who', 'how', 'many', 'much', 'some', 'all', 'any',
    'this', 'that', 'these', 'those', 'can', 'could', 'would', 'should', 'will',
    'for', 'to', 'of', 'at', 'by', 'with', 'about', 'into', 'through', 'during',
    'before', 'after', 'above', 'below', 'between', 'under', 'again', 'further',
    'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'both',
    'each', 'few', 'more', 'most', 'other', 'some', 'such', 'only', 'own', 'same',
    'than', 'too', 'very', 'just', 'now', 'also', 'well', 'back', 'even', 'still',
    'need', 'want', 'give', 'take', 'make', 'know', 'think', 'see', 'come', 'want'
  ];

  return commonWords.includes(word.toLowerCase());
}

/**
 * Get learned vocabulary statistics
 */
export async function getVocabularyStats() {
  try {
    const synonyms = await models.Synonyms.find({});
    
    const stats = {
      totalSynonyms: synonyms.length,
      tableSynonyms: synonyms.filter(s => s.target_kind === 'table').length,
      columnSynonyms: synonyms.filter(s => s.target_kind === 'column').length,
      highConfidence: synonyms.filter(s => s.weight >= 1.0).length,
      mediumConfidence: synonyms.filter(s => s.weight >= 0.5 && s.weight < 1.0).length,
      lowConfidence: synonyms.filter(s => s.weight < 0.5).length
    };

    return stats;

  } catch (error) {
    logger.error('Error getting vocabulary stats:', error);
    return null;
  }
}

/**
 * Validate and clean up learned synonyms
 */
export async function validateSynonyms() {
  try {
    const synonyms = await models.Synonyms.find({});
    let removed = 0;

    for (const synonym of synonyms) {
      // Remove very low confidence synonyms (< 0.2)
      if (synonym.weight < 0.2) {
        await models.Synonyms.delete({ id: synonym.id });
        removed++;
        continue;
      }

      // Remove if target entity no longer exists
      const targetKind = synonym.target_kind;
      const targetId = synonym.target_id;

      if (targetKind === 'table') {
        const table = await models.TablesCache.findOne({ id: targetId });
        if (!table) {
          await models.Synonyms.delete({ id: synonym.id });
          removed++;
        }
      } else if (targetKind === 'column') {
        const column = await models.ColumnsCache.findOne({ id: targetId });
        if (!column) {
          await models.Synonyms.delete({ id: synonym.id });
          removed++;
        }
      }
    }

    logger.info(`Synonym validation complete. Removed ${removed} invalid synonyms.`);
    
    return { removed, remaining: synonyms.length - removed };

  } catch (error) {
    logger.error('Error validating synonyms:', error);
    return null;
  }
}

export default {
  learnFromSuccessfulQuery,
  getVocabularyStats,
  validateSynonyms
};
