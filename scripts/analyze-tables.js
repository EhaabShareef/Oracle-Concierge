import { withOra } from '../src/db/oracle.js';

async function analyzeTables() {
  try {
    console.log('🔍 Analyzing OPERA database tables for priority classification...');
    
    const tables = await withOra(async (c) => {
      const r = await c.execute(
        `SELECT t.OWNER, t.TABLE_NAME, c.COMMENTS
         FROM ALL_TABLES t
         LEFT JOIN ALL_TAB_COMMENTS c
           ON c.OWNER = t.OWNER AND c.TABLE_NAME = t.TABLE_NAME
         WHERE t.OWNER = 'OPERA'
         ORDER BY t.TABLE_NAME`,
        [], { outFormat: 4002 });
      return r.rows;
    });
    
    console.log(`📊 Found ${tables.length} tables in OPERA schema`);
    console.log('');
    
    // Analyze by keywords
    const keywords = ['RESERVATION', 'FINANCIAL', 'RESORT', 'NAME', 'FOLIO', 'APPLICATION', 'AR'];
    const categorized = {};
    
    keywords.forEach(keyword => {
      categorized[keyword] = tables.filter(t => 
        t.TABLE_NAME.toUpperCase().includes(keyword)
      );
    });
    
    // Show categorized results
    keywords.forEach(keyword => {
      const matches = categorized[keyword];
      console.log(`🔍 ${keyword} (${matches.length} tables):`);
      matches.forEach(table => {
        console.log(`   - ${table.TABLE_NAME} ${table.COMMENTS ? '(' + table.COMMENTS + ')' : ''}`);
      });
      console.log('');
    });
    
    // Show top 20 most common table name patterns
    console.log('📈 Top 20 table name patterns:');
    const patterns = {};
    tables.forEach(table => {
      const words = table.TABLE_NAME.split('_');
      words.forEach(word => {
        if (word.length > 2) {
          patterns[word] = (patterns[word] || 0) + 1;
        }
      });
    });
    
    const sortedPatterns = Object.entries(patterns)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 20);
    
    sortedPatterns.forEach(([word, count]) => {
      console.log(`   - ${word}: ${count} tables`);
    });
    
    // Generate priority suggestions
    console.log('');
    console.log('🎯 Suggested Priority Classifications:');
    
    // Critical tables (containing multiple high-priority keywords)
    const criticalTables = tables.filter(table => {
      const name = table.TABLE_NAME.toUpperCase();
      const criticalKeywords = ['RESERVATION', 'NAME', 'FOLIO'];
      return criticalKeywords.some(keyword => name.includes(keyword)) && 
             name.includes('RESERVATION');
    });
    
    console.log('🔴 CRITICAL Tables:');
    criticalTables.forEach(table => {
      console.log(`   - ${table.TABLE_NAME}`);
    });
    
    // High priority tables
    const highTables = tables.filter(table => {
      const name = table.TABLE_NAME.toUpperCase();
      const highKeywords = ['FINANCIAL', 'RESORT', 'AR', 'APPLICATION'];
      return highKeywords.some(keyword => name.includes(keyword));
    });
    
    console.log('');
    console.log('🟡 HIGH Priority Tables:');
    highTables.forEach(table => {
      console.log(`   - ${table.TABLE_NAME}`);
    });
    
  } catch (error) {
    console.error('❌ Error analyzing tables:', error.message);
  }
}

analyzeTables();
