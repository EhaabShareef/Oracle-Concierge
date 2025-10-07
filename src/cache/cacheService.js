import Fuse from 'fuse.js';
import { models } from '../orm/models.js';

let memory = { tables: [], columns: [], synonyms: [], relationships: [] };
let tableFuse, columnFuse;

const COMMON_WORDS = new Set([
  'the','and','or','with','from','into','table','tables','all','show','list','get','find','where','what','me','for','last','month','since','after','before','select','limit'
]);

export async function loadCacheToMemory() {
  const t = await models.TablesCache.getAllTables();
  const c = await models.ColumnsCache.find();
  const s = await models.Synonyms.getAllSynonyms();
  const r = await models.Relationships.getAllRelationships();

  memory = { tables: t, columns: c, synonyms: s, relationships: r };

  const tablesAug = t.map(row => ({
    ...row,
    // Precompute identifiers for better matching (supports schema.table lookups)
    full_id: `${row.owner}.${row.table_name}`,
    synonyms: s
      .filter(x => x.target_kind === 'table' && x.target_id === row.id)
      .map(x => x.alias)
  }));
  
  const columnsAug = c.map(row => ({
    ...row,
    full_id: row.id,
    table_full_id: row.table_id,
    synonyms: s
      .filter(x => x.target_kind === 'column' && x.target_id === row.id)
      .map(x => x.alias)
  }));

  tableFuse = new Fuse(tablesAug, { 
    keys: ['table_name', 'table_comment', 'owner', 'full_id', 'synonyms'], 
    includeScore: true, 
    threshold: 0.35 
  });
  
  columnFuse = new Fuse(columnsAug, { 
    keys: ['column_name', 'column_comment', 'full_id', 'table_full_id', 'synonyms'], 
    includeScore: true, 
    threshold: 0.35 
  });
}

export function resolveBestTable(query) {
  if (!tableFuse) {
    throw new Error('Cache not loaded. Call loadCacheToMemory() first.');
  }
  if (!query) {
    return [];
  }

  const normalized = query.trim().toUpperCase();

  // Direct owner.table match if possible
  const direct = memory.tables.find(t => `${t.owner}.${t.table_name}`.toUpperCase() === normalized);
  if (direct) {
    return [{ score: 1, ...direct }];
  }

  // Also try matching against table name only when query contains schema prefix
  if (normalized.includes('.')) {
    const [, tablePart] = normalized.split('.');
    const tableOnly = memory.tables.filter(t => t.table_name.toUpperCase() === tablePart);
    if (tableOnly.length > 0) {
      return tableOnly.map(t => ({ score: 0.95, ...t }));
    }
  }

  const directResults = tableFuse.search(query);
  if (directResults.length > 0) {
    return directResults.map(r => ({ score: 1 - r.score, ...r.item }));
  }

  // Fallback: search individual significant words if full query fails
  const tokens = query
    .split(/[^a-z0-9_$]+/i)
    .map(token => token.trim())
    .filter(token => token.length >= 3 && !COMMON_WORDS.has(token.toLowerCase()));

  const seen = new Map();
  for (const token of tokens) {
    const matches = tableFuse.search(token).slice(0, 3);
    for (const match of matches) {
      if (!seen.has(match.item.id) || seen.get(match.item.id) > match.score) {
        seen.set(match.item.id, match.score);
      }
    }
  }

  return Array.from(seen.entries())
    .map(([id, fuseScore]) => {
      const item = memory.tables.find(t => t.id === id);
      return item ? { score: 1 - fuseScore, ...item } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export function resolveBestColumn(query, tableId = null) {
  if (!columnFuse) {
    throw new Error('Cache not loaded. Call loadCacheToMemory() first.');
  }
  
  if (!query) {
    return [];
  }

  const normalized = query.trim().toUpperCase();

  let list = memory.columns;
  if (tableId) {
    list = memory.columns.filter(c => c.table_id === tableId);
  }

  // Direct match on fully qualified column id
  const direct = list.find(c => c.id.toUpperCase() === normalized);
  if (direct) {
    return [{ score: 1, ...direct }];
  }

  // Handle owner.table.column lookups by splitting
  if (normalized.includes('.')) {
    const parts = normalized.split('.');
    const columnPart = parts[parts.length - 1];
    const matches = list.filter(c => c.column_name.toUpperCase() === columnPart);
    if (matches.length > 0) {
      return matches.map(c => ({ score: 0.95, ...c }));
    }
  }
  
  const fuse = new Fuse(list, { 
    keys: ['column_name', 'column_comment', 'synonyms'], 
    includeScore: true, 
    threshold: 0.35 
  });
  
  return fuse.search(query).map(r => ({ score: 1 - r.score, ...r.item }));
}

export function tableExists(id) {
  return memory.tables.some(t => t.id === id);
}

export function columnExists(id) {
  return memory.columns.some(c => c.id === id);
}

export function getRelationships() {
  return memory.relationships;
}

export function getTableById(id) {
  return memory.tables.find(t => t.id === id) || null;
}

export function getColumnById(id) {
  return memory.columns.find(c => c.id === id) || null;
}

export function getColumnsByTable(tableId) {
  return memory.columns.filter(c => c.table_id === tableId);
}

export function findRelationshipsForTable(tableId) {
  return memory.relationships.filter(r => 
    r.left_table_id === tableId || r.right_table_id === tableId
  );
}
