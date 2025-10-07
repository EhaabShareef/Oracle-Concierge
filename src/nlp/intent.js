export function detectIntent(text) {
  const s = text.toLowerCase().trim();

  // "columns in/of/for table" and variants like "show columns for", "what columns are in"
  const colMatch = s.match(/^(?:columns?|show\s+columns?|what\s+columns(?:\s+are)?)\s+(?:in|of|for)\s+(.+)/i);
  if (colMatch) {
    const table = colMatch[1].trim();
    return { kind: 'find_columns', table };
  }
  
  // "which table has/contains column"
  if (/^which\s+table\s+(has|contains)\s+/.test(s)) {
    const col = s.replace(/^which\s+table\s+(has|contains)\s+/, '').trim();
    return { kind: 'find_by_column', column: col };
  }
  // Variants: "where to find <column>"
  if (/^where\s+to\s+find\s+/.test(s)) {
    const col = s.replace(/^where\s+to\s+find\s+/, '').trim();
    return { kind: 'find_by_column', column: col };
  }
  
  // "list tables" or "show tables" (+ variants: show me all tables, what tables are available)
  if (/^(?:list|show)(?:\s+me)?(?:\s+all)?\s+tables?/.test(s) || /what\s+tables\s+are\s+(available|there)/.test(s)) {
    return { kind: 'find_table' };
  }
  
  // Queries mentioning joins, relations, or "with"
  if (/(join|with|relation|connected|link)/.test(s)) {
    return { kind: 'run_select', wantsJoin: true };
  }
  
  // Date-based queries
  if (/(since|from|between|after|before)\s+\d{4}-\d{2}-\d{2}/.test(s)) {
    return { kind: 'run_select', hasDateFilter: true };
  }
  
  // Aggregation queries
  if (/(count|sum|avg|min|max|group\s+by)/.test(s)) {
    return { kind: 'run_select', wantsAggregation: true };
  }
  
  // Default to SELECT query
  return { kind: 'run_select' };
}
