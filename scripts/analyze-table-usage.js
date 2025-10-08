import { withOra } from './src/db/oracle.js';

async function analyzeTableUsage() {
  try {
    console.log('🔍 Analyzing OPERA database table usage statistics...');
    console.log('📊 This will help determine actual table importance based on usage patterns');
    console.log('');
    
    const usageQuery = `
WITH execs AS (
  SELECT p.object_owner AS owner,
         p.object_name  AS table_name,
         SUM(s.executions)   AS execs,
         SUM(s.buffer_gets)  AS buffer_gets,
         SUM(s.disk_reads)   AS disk_reads,
         SUM(s.elapsed_time) AS elapsed_us
  FROM   v$sql_plan p
  JOIN   v$sql s
    ON   s.sql_id = p.sql_id
   AND   s.child_number = p.child_number
  WHERE  p.object_type IN ('TABLE','TABLE PARTITION','TABLE SUBPARTITION')
    AND  p.object_owner = UPPER('OPERA')
  GROUP BY p.object_owner, p.object_name
),
reads AS (
  SELECT owner,
         object_name AS table_name,
         SUM(value) AS logical_reads
  FROM   v$segment_statistics
  WHERE  owner = UPPER('OPERA')
    AND  object_type = 'TABLE'
    AND  statistic_name = 'logical reads'
  GROUP BY owner, object_name
),
mods AS (
  SELECT table_owner AS owner,
         table_name,
         SUM(NVL(inserts,0)+NVL(updates,0)+NVL(deletes,0)) AS dml
  FROM   all_tab_modifications
  WHERE  table_owner = UPPER('OPERA')
  GROUP BY table_owner, table_name
),
sz AS (
  SELECT owner,
         segment_name AS table_name,
         SUM(bytes) AS bytes
  FROM   dba_segments
  WHERE  owner = UPPER('OPERA')
    AND  segment_type IN ('TABLE','TABLE PARTITION','TABLE SUBPARTITION')
  GROUP BY owner, segment_name
),
joined AS (
  SELECT COALESCE(e.owner,r.owner,m.owner,s.owner) AS owner,
         COALESCE(e.table_name,r.table_name,m.table_name,s.table_name) AS table_name,
         NVL(e.execs,0)          AS execs,
         NVL(e.buffer_gets,0)    AS buffer_gets,
         NVL(e.disk_reads,0)     AS disk_reads,
         NVL(r.logical_reads,0)  AS logical_reads,
         NVL(m.dml,0)            AS dml,
         NVL(s.bytes,0)          AS bytes
  FROM   execs e
  FULL OUTER JOIN reads r USING (owner, table_name)
  FULL OUTER JOIN mods  m USING (owner, table_name)
  FULL OUTER JOIN sz    s USING (owner, table_name)
),
norm AS (
  SELECT j.*,
         CASE WHEN MAX(execs)         OVER() = 0 THEN 0 ELSE execs         / MAX(execs)         OVER() END AS execs_n,
         CASE WHEN MAX(logical_reads) OVER() = 0 THEN 0 ELSE logical_reads / MAX(logical_reads) OVER() END AS logical_reads_n,
         CASE WHEN MAX(dml)           OVER() = 0 THEN 0 ELSE dml           / MAX(dml)           OVER() END AS dml_n,
         CASE WHEN MAX(bytes)         OVER() = 0 THEN 0 ELSE bytes         / MAX(bytes)         OVER() END AS bytes_n
  FROM   joined j
)
SELECT owner, table_name,
       execs, logical_reads, dml, 
       ROUND(bytes/1024/1024, 2) AS size_mb,
       ROUND( 0.40*execs_n
            + 0.40*logical_reads_n
            + 0.15*dml_n
            + 0.05*bytes_n, 4) AS importance_score
FROM   norm
WHERE  (execs > 0 OR logical_reads > 0 OR dml > 0 OR bytes > 0)
ORDER BY importance_score DESC
FETCH FIRST 100 ROWS ONLY`;

    console.log('📈 Executing usage analysis query...');
    const results = await withOra(async (c) => {
      const r = await c.execute(usageQuery, [], { outFormat: 4002 });
      return r.rows;
    });
    
    if (results.length === 0) {
      console.log('⚠️  No usage statistics found. This might be due to:');
      console.log('   - Insufficient privileges to access v$ views');
      console.log('   - No recent activity in the database');
      console.log('   - Statistics collection disabled');
      console.log('');
      console.log('🔄 Falling back to keyword-based analysis...');
      return await fallbackKeywordAnalysis();
    }
    
    console.log(`📊 Found usage statistics for ${results.length} tables`);
    console.log('');
    
    // Categorize by importance score
    const critical = results.filter(r => r.IMPORTANCE_SCORE >= 0.8);
    const high = results.filter(r => r.IMPORTANCE_SCORE >= 0.5 && r.IMPORTANCE_SCORE < 0.8);
    const medium = results.filter(r => r.IMPORTANCE_SCORE >= 0.2 && r.IMPORTANCE_SCORE < 0.5);
    const low = results.filter(r => r.IMPORTANCE_SCORE > 0 && r.IMPORTANCE_SCORE < 0.2);
    
    console.log('🎯 Usage-Based Priority Classification:');
    console.log('');
    
    console.log(`🔴 CRITICAL Tables (Score ≥ 0.8) - ${critical.length} tables:`);
    critical.forEach(table => {
      console.log(`   - ${table.TABLE_NAME} (Score: ${table.IMPORTANCE_SCORE}, Execs: ${table.EXECS || 0}, Reads: ${table.LOGICAL_READS || 0}, DML: ${table.DML || 0}, Size: ${table.SIZE_MB}MB)`);
    });
    console.log('');
    
    console.log(`🟡 HIGH Priority Tables (Score 0.5-0.8) - ${high.length} tables:`);
    high.slice(0, 20).forEach(table => {
      console.log(`   - ${table.TABLE_NAME} (Score: ${table.IMPORTANCE_SCORE})`);
    });
    if (high.length > 20) {
      console.log(`   ... and ${high.length - 20} more high priority tables`);
    }
    console.log('');
    
    console.log(`⚪ MEDIUM Priority Tables (Score 0.2-0.5) - ${medium.length} tables:`);
    console.log(`   ... ${medium.length} medium priority tables`);
    console.log('');
    
    console.log(`🔵 LOW Priority Tables (Score 0.0-0.2) - ${low.length} tables:`);
    console.log(`   ... ${low.length} low priority tables`);
    console.log('');
    
    // Generate updated priority configuration
    console.log('📝 Generated Priority Configuration:');
    console.log('');
    
    const criticalTables = critical.map(t => t.TABLE_NAME);
    const highTables = high.map(t => t.TABLE_NAME);
    const mediumTables = medium.map(t => t.TABLE_NAME);
    
    console.log('export const TABLE_PRIORITIES = {');
    console.log('  // Critical operational tables - highest priority (1)');
    console.log('  CRITICAL: [');
    criticalTables.forEach(table => {
      console.log(`    '${table}',`);
    });
    console.log('  ],');
    console.log('');
    console.log('  // High importance tables - second priority (2)');
    console.log('  HIGH: [');
    highTables.forEach(table => {
      console.log(`    '${table}',`);
    });
    console.log('  ],');
    console.log('');
    console.log('  // Medium importance tables - third priority (3)');
    console.log('  MEDIUM: [');
    mediumTables.slice(0, 50).forEach(table => {
      console.log(`    '${table}',`);
    });
    console.log('  ],');
    console.log('');
    console.log('  // Low importance tables - fourth priority (4)');
    console.log('  LOW: [');
    console.log('    // Tables with low usage scores fall here');
    console.log('  ],');
    console.log('');
    console.log('  // Archive tables - lowest priority (5)');
    console.log('  ARCHIVE: [');
    console.log('    // Archive and historical tables fall here');
    console.log('  ]');
    console.log('};');
    
    // Save results to file for further analysis
    const fs = await import('fs/promises');
    const resultsData = {
      timestamp: new Date().toISOString(),
      totalTables: results.length,
      critical: critical.length,
      high: high.length,
      medium: medium.length,
      low: low.length,
      tables: results.map(r => ({
        name: r.TABLE_NAME,
        score: r.IMPORTANCE_SCORE,
        execs: r.EXECS,
        reads: r.LOGICAL_READS,
        dml: r.DML,
        sizeMB: r.SIZE_MB
      }))
    };
    
    await fs.writeFile('table-usage-analysis.json', JSON.stringify(resultsData, null, 2));
    console.log('');
    console.log('💾 Results saved to table-usage-analysis.json');
    
  } catch (error) {
    console.error('❌ Error analyzing table usage:', error.message);
    console.log('');
    console.log('🔄 Falling back to keyword-based analysis...');
    return await fallbackKeywordAnalysis();
  }
}

async function fallbackKeywordAnalysis() {
  console.log('🔍 Performing keyword-based fallback analysis...');
  
  const tables = await withOra(async (c) => {
    const r = await c.execute(
      `SELECT t.TABLE_NAME, c.COMMENTS
       FROM ALL_TABLES t
       LEFT JOIN ALL_TAB_COMMENTS c
         ON c.OWNER = t.OWNER AND c.TABLE_NAME = t.TABLE_NAME
       WHERE t.OWNER = 'OPERA'
       ORDER BY t.TABLE_NAME`,
      [], { outFormat: 4002 });
    return r.rows;
  });
  
  // Simple keyword-based prioritization
  const keywords = {
    CRITICAL: ['RESERVATION', 'NAME', 'FOLIO'],
    HIGH: ['FINANCIAL', 'RESORT', 'AR', 'APPLICATION', 'PAYMENT', 'GUEST', 'ROOM'],
    MEDIUM: ['RATE', 'MEMBERSHIP', 'GDS', 'TEMPLATE', 'LOG', 'TEMP'],
    LOW: ['STAGE', 'BACKUP', 'HISTORY', 'ARCHIVE']
  };
  
  const categorized = { CRITICAL: [], HIGH: [], MEDIUM: [], LOW: [] };
  
  tables.forEach(table => {
    const name = table.TABLE_NAME.toUpperCase();
    let category = 'MEDIUM'; // default
    
    for (const [cat, words] of Object.entries(keywords)) {
      if (words.some(word => name.includes(word))) {
        category = cat;
        break;
      }
    }
    
    categorized[category].push(table.TABLE_NAME);
  });
  
  console.log('📊 Keyword-based categorization:');
  Object.entries(categorized).forEach(([category, tables]) => {
    console.log(`   ${category}: ${tables.length} tables`);
  });
  
  return categorized;
}

analyzeTableUsage();
