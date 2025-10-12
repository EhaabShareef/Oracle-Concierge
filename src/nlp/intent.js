export function detectIntent(text) {
  console.log('detectIntent called with text:', text, 'type:', typeof text);
  
  // Ensure text is a string
  const textString = String(text);
  const s = textString.toLowerCase().trim();

  // OPERA-specific business terms
  const operaTerms = {
    reservations: ['reservation', 'booking', 'bookings', 'resv', 'res', 'guest reservation'],
    guests: ['guest', 'guests', 'profile', 'profiles', 'customer', 'customers'],
    rooms: ['room', 'rooms', 'room type', 'roomtype', 'accommodation'],
    checkin: ['check in', 'checkin', 'arrival', 'arrivals', 'check-in'],
    checkout: ['check out', 'checkout', 'departure', 'departures', 'check-out'],
    folio: ['folio', 'bill', 'billing', 'invoice', 'payment'],
    rates: ['rate', 'rates', 'pricing', 'price', 'tariff'],
    blocks: ['block', 'blocks', 'group', 'groups', 'corporate'],
    activities: ['activity', 'activities', 'event', 'events', 'meeting']
  };

  // OPERA business intent detection
  for (const [category, terms] of Object.entries(operaTerms)) {
    for (const term of terms) {
      if (s.includes(term)) {
        return { kind: 'run_select', businessCategory: category, businessTerm: term };
      }
    }
  }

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
  
  // How-to questions (OPERA operations)
  if (/^(how\s+do\s+i|how\s+to|how\s+can\s+i|how\s+should\s+i)/.test(s)) {
    return { kind: 'operational_help', query: s };
  }
  
  // Configuration/setup questions
  if (/(configure|setup|setting|config|application setting)/.test(s)) {
    return { kind: 'configuration_help', query: s };
  }
  
  // Report-related queries
  if (/(report|reports|reporting|generate|export)/.test(s)) {
    return { kind: 'reporting_help', query: s };
  }
  
  // Permission-related queries
  if (/(permission|permissions|access|security|user|role)/.test(s)) {
    return { kind: 'permission_help', query: s };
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
