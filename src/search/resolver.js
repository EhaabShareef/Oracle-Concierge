import { resolveBestTable, resolveBestColumn, getRelationships, findRelationshipsForTable } from '../cache/cacheService.js';

export function resolveTable(query, context = {}) {
  if (!query || typeof query !== 'string') {
    return { success: false, error: 'Invalid table query' };
  }
  
  try {
    const candidates = resolveBestTable(query);
    
    if (candidates.length === 0) {
      return { 
        success: false, 
        error: `No tables found matching "${query}"`,
        suggestions: getTableSuggestions(query)
      };
    }
    
    return {
      success: true,
      table: candidates[0],
      candidates: candidates.slice(0, 5), // Top 5 matches
      confidence: candidates[0].score
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export function resolveColumn(query, tableId = null, context = {}) {
  if (!query || typeof query !== 'string') {
    return { success: false, error: 'Invalid column query' };
  }
  
  try {
    const candidates = resolveBestColumn(query, tableId);
    
    if (candidates.length === 0) {
      return { 
        success: false, 
        error: `No columns found matching "${query}"${tableId ? ` in table ${tableId}` : ''}`,
        suggestions: getColumnSuggestions(query, tableId)
      };
    }
    
    return {
      success: true,
      column: candidates[0],
      candidates: candidates.slice(0, 5), // Top 5 matches
      confidence: candidates[0].score
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export function resolveJoinPath(fromTableId, toTableId, context = {}) {
  if (!fromTableId || !toTableId) {
    return { success: false, error: 'Both table IDs required for join resolution' };
  }
  
  try {
    const relationships = getRelationships();
    
    // Find direct relationships
    const directRels = relationships.filter(rel => 
      (rel.left_table_id === fromTableId && rel.right_table_id === toTableId) ||
      (rel.right_table_id === fromTableId && rel.left_table_id === toTableId)
    );
    
    if (directRels.length > 0) {
      return {
        success: true,
        path: [directRels[0]], // Use highest confidence relationship
        confidence: directRels[0].confidence
      };
    }
    
    // TODO: Implement multi-hop pathfinding for Phase 8
    return {
      success: false,
      error: 'No direct relationship found. Multi-hop joins not yet implemented.',
      suggestions: ['Use tables with direct foreign key relationships']
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export function findTablesWithColumn(columnName, context = {}) {
  if (!columnName || typeof columnName !== 'string') {
    return { success: false, error: 'Invalid column name' };
  }
  
  try {
    const result = resolveColumn(columnName);
    
    if (!result.success) {
      return result;
    }
    
    // Group columns by table
    const tablesByColumn = {};
    result.candidates.forEach(candidate => {
      if (!tablesByColumn[candidate.table_id]) {
        tablesByColumn[candidate.table_id] = [];
      }
      tablesByColumn[candidate.table_id].push(candidate);
    });
    
    return {
      success: true,
      tables: Object.keys(tablesByColumn).map(tableId => ({
        tableId,
        columns: tablesByColumn[tableId],
        bestMatch: tablesByColumn[tableId][0]
      }))
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function getTableSuggestions(query) {
  // Simple suggestion logic - could be enhanced with fuzzy matching
  const suggestions = [
    'Try a more specific table name',
    'Check if the table exists in your schema',
    'Use partial matching (e.g., "res" for "reservations")'
  ];
  
  return suggestions;
}

function getColumnSuggestions(query, tableId) {
  const suggestions = [
    'Try a more specific column name',
    'Check if the column exists in the specified table'
  ];
  
  if (!tableId) {
    suggestions.push('Try specifying a table context');
  }
  
  return suggestions;
}
