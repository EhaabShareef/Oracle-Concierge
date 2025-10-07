/**
 * Light tokenization helpers for parsing natural language queries
 */

export function tokenize(text) {
  return text
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(token => token.length > 0);
}

export function extractTableName(text) {
  // Common patterns for table references, support schema.table names
  const patterns = [
    /(?:from|in|of|for)\s+([a-z0-9_$]+(?:\.[a-z0-9_$]+)?)/i,
    /^([a-z0-9_$]+(?:\.[a-z0-9_$]+)?)\s+(?:where|with|list|show)/i,
    /^([a-z0-9_$]+(?:\.[a-z0-9_$]+)?)$/i
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const candidate = match[1].trim();
      if (candidate.length <= 2 || isCommonWord(candidate)) {
        continue;
      }
      return candidate;
    }
  }
  
  return null;
}

export function extractColumnNames(text) {
  // Extract column names from various patterns
  const patterns = [
    /(?:select|show|list)\s+([a-z_,\s]+?)(?:\s+from|\s+where|\s+order|\s+limit|$)/i,
    /(?:where|and|or)\s+([a-z_]+)\s*[=<>!]/i,
    /(?:order\s+by|group\s+by)\s+([a-z_,\s]+)/i
  ];
  
  const columns = [];
  
  for (const pattern of patterns) {
    // Add global flag for matchAll
    const globalPattern = new RegExp(pattern.source, pattern.flags + 'g');
    const matches = text.matchAll(globalPattern);
    for (const match of matches) {
      const cols = match[1].split(',').map(col => col.trim()).filter(Boolean);
      columns.push(...cols);
    }
  }
  
  return [...new Set(columns)]; // Remove duplicates
}

export function extractFilters(text) {
  const filters = [];
  
  // Equality filters: column=value
  const eqPattern = /([a-z_]+)\s*=\s*([a-z0-9_%\-:]+)/gi;
  let match;
  while ((match = eqPattern.exec(text)) !== null) {
    filters.push({
      type: 'eq',
      column: match[1].trim(),
      value: match[2].trim()
    });
  }
  
  // LIKE filters: column like pattern
  const likePattern = /([a-z_]+)\s+like\s+([a-z0-9_%\-:]+)/gi;
  while ((match = likePattern.exec(text)) !== null) {
    filters.push({
      type: 'like',
      column: match[1].trim(),
      value: match[2].trim()
    });
  }
  
  // Date filters: since/from/between dates
  const datePattern = /(since|from|after)\s+(\d{4}-\d{2}-\d{2})/gi;
  while ((match = datePattern.exec(text)) !== null) {
    filters.push({
      type: 'gte',
      column: 'date', // Will be resolved to actual date column
      value: match[2].trim()
    });
  }
  
  return filters;
}

export function extractOrderBy(text) {
  const orderPattern = /order\s+by\s+([a-z_]+)(?:\s+(asc|desc))?/i;
  const match = text.match(orderPattern);
  
  if (match) {
    return {
      column: match[1].trim(),
      direction: (match[2] || 'desc').toLowerCase()
    };
  }
  
  return null;
}

export function extractLimit(text) {
  const limitPattern = /limit\s+(\d{1,4})/i;
  const match = text.match(limitPattern);
  
  return match ? parseInt(match[1], 10) : null;
}

export function extractJoinHints(text) {
  const hints = [];
  
  // Look for "with" or "join" keywords
  if (/\bwith\b/.test(text)) {
    hints.push('with');
  }
  
  if (/\bjoin\b/.test(text)) {
    hints.push('join');
  }
  
  // Look for table names that might indicate joins
  const tablePattern = /\b([a-z_]+)\s+(?:with|and)\s+([a-z_]+)\b/i;
  const match = text.match(tablePattern);
  if (match) {
    hints.push({
      type: 'table_pair',
      table1: match[1],
      table2: match[2]
    });
  }
  
  return hints;
}

function isCommonWord(word) {
  const commonWords = new Set([
    'the', 'and', 'or', 'where', 'from', 'select', 'show', 'list', 'get', 'find',
    'with', 'order', 'by', 'limit', 'group', 'having', 'join', 'on', 'as', 'in',
    'like', 'between', 'not', 'null', 'is', 'are', 'was', 'were', 'have', 'has',
    'last', 'month', 'in', 'for', 'since', 'after', 'before'
  ]);
  return commonWords.has(word.toLowerCase());
}
