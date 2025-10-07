import { withOra } from '../db/oracle.js';
import { models } from '../orm/models.js';
import { orm } from '../orm/index.js';

export async function ingestOracleMetadata() {
  const now = new Date();
  console.log('🔍 Fetching OPERA schema metadata from Oracle...');

  const tables = await withOra(async (c) => {
    const r = await c.execute(
      `SELECT t.OWNER, t.TABLE_NAME, c.COMMENTS
       FROM ALL_TABLES t
       LEFT JOIN ALL_TAB_COMMENTS c
         ON c.OWNER = t.OWNER AND c.TABLE_NAME = t.TABLE_NAME
       WHERE t.OWNER = 'OPERA'`,
      [], { outFormat: 4002 });
    return r.rows;
  });

  const cols = await withOra(async (c) => {
    const r = await c.execute(
      `SELECT c.OWNER, c.TABLE_NAME, c.COLUMN_NAME, c.DATA_TYPE, c.NULLABLE, cm.COMMENTS
       FROM ALL_TAB_COLUMNS c
       LEFT JOIN ALL_COL_COMMENTS cm
         ON cm.OWNER = c.OWNER AND cm.TABLE_NAME = c.TABLE_NAME AND cm.COLUMN_NAME = c.COLUMN_NAME
       WHERE c.OWNER = 'OPERA'
       ORDER BY c.OWNER, c.TABLE_NAME, c.COLUMN_ID`,
      [], { outFormat: 4002 });
    return r.rows;
  });

  const rels = await withOra(async (c) => {
    const r = await c.execute(
      `SELECT a.OWNER, a.TABLE_NAME, ac.COLUMN_NAME,
              r.OWNER AS R_OWNER, r.TABLE_NAME AS R_TABLE_NAME, rc.COLUMN_NAME AS R_COLUMN_NAME
       FROM ALL_CONSTRAINTS a
       JOIN ALL_CONS_COLUMNS ac ON a.OWNER = ac.OWNER AND a.CONSTRAINT_NAME = ac.CONSTRAINT_NAME
       JOIN ALL_CONSTRAINTS r ON a.R_OWNER = r.OWNER AND a.R_CONSTRAINT_NAME = r.CONSTRAINT_NAME
       JOIN ALL_CONS_COLUMNS rc ON r.OWNER = rc.OWNER AND r.CONSTRAINT_NAME = rc.CONSTRAINT_NAME AND rc.POSITION = ac.POSITION
       WHERE a.CONSTRAINT_TYPE = 'R' 
       AND a.OWNER = 'OPERA' 
       AND r.OWNER = 'OPERA'`,
      [], { outFormat: 4002 });
    return r.rows;
  });

  console.log(`📊 Found ${tables.length} tables in OPERA schema`);
  console.log(`📋 Found ${cols.length} columns in OPERA schema`);
  console.log(`🔗 Found ${rels.length} relationships in OPERA schema`);
  console.log('');

  await orm.withTransaction(async (conn) => {
    // Ingest tables
    console.log(`📊 Ingesting ${tables.length} tables...`);
    for (let i = 0; i < tables.length; i++) {
      const t = tables[i];
      await models.TablesCache.upsertTable(
        t.OWNER, 
        t.TABLE_NAME, 
        t.COMMENTS || null
      );
      
      // Progress bar for tables
      const progress = Math.round((i + 1) / tables.length * 50);
      const bar = '█'.repeat(progress) + '░'.repeat(50 - progress);
      process.stdout.write(`\rTables: [${bar}] ${i + 1}/${tables.length} (${Math.round((i + 1) / tables.length * 100)}%)`);
    }
    console.log(''); // New line after progress bar

    // Ingest columns
    console.log(`📋 Ingesting ${cols.length} columns...`);
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      await models.ColumnsCache.upsertColumn(
        c.OWNER,
        c.TABLE_NAME,
        c.COLUMN_NAME,
        c.DATA_TYPE,
        c.NULLABLE === 'Y',
        c.COMMENTS || null
      );
      
      // Progress bar for columns
      const progress = Math.round((i + 1) / cols.length * 50);
      const bar = '█'.repeat(progress) + '░'.repeat(50 - progress);
      process.stdout.write(`\rColumns: [${bar}] ${i + 1}/${cols.length} (${Math.round((i + 1) / cols.length * 100)}%)`);
    }
    console.log(''); // New line after progress bar

    // Ingest relationships
    console.log(`🔗 Ingesting ${rels.length} relationships...`);
    for (let i = 0; i < rels.length; i++) {
      const r = rels[i];
      await models.Relationships.createRelationship(
        `${r.OWNER}.${r.TABLE_NAME}`,
        `${r.R_OWNER}.${r.R_TABLE_NAME}`,
        r.COLUMN_NAME,
        r.R_COLUMN_NAME,
        'constraint',
        0.9
      );
      
      // Progress bar for relationships
      const progress = Math.round((i + 1) / rels.length * 50);
      const bar = '█'.repeat(progress) + '░'.repeat(50 - progress);
      process.stdout.write(`\rRelationships: [${bar}] ${i + 1}/${rels.length} (${Math.round((i + 1) / rels.length * 100)}%)`);
    }
    console.log(''); // New line after progress bar
  });
  
  console.log('✅ OPERA schema metadata ingestion completed successfully!');
}
