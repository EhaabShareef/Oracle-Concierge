import { ingestOracleMetadata } from '../ingest/oracleIntrospect.js';

console.log('🚀 Starting Oracle metadata ingestion for OPERA schema...');
console.log('This will cache all tables, columns, and relationships from the OPERA schema');
console.log('');

const startTime = Date.now();

ingestOracleMetadata()
  .then(() => { 
    const duration = Date.now() - startTime;
    console.log('');
    console.log(`🎉 Cache refresh completed successfully in ${(duration / 1000).toFixed(2)} seconds!`);
    console.log('✅ OPERA schema is now cached and ready for queries');
    process.exit(0); 
  })
  .catch(err => { 
    console.error('');
    console.error('❌ Error refreshing cache:', err.message);
    console.error('');
    console.error('🔧 Troubleshooting tips:');
    console.error('1. Check Oracle connection and credentials');
    console.error('2. Verify OPERA schema exists and is accessible');
    console.error('3. Check PostgreSQL connection');
    console.error('4. Review error details above');
    process.exit(1); 
  });
