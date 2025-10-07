import cron from 'node-cron';
import { ingestOracleMetadata } from '../ingest/oracleIntrospect.js';
import { loadCacheToMemory } from '../cache/cacheService.js';

console.log('Setting up nightly cache refresh...');

// Run every day at 2 AM
cron.schedule('0 2 * * *', async () => {
  console.log('Starting nightly cache refresh...');
  try {
    await ingestOracleMetadata();
    await loadCacheToMemory();
    console.log('✅ Nightly cache refresh completed');
  } catch (error) {
    console.error('❌ Nightly cache refresh failed:', error.message);
  }
});

console.log('Nightly cache refresh scheduled for 2 AM daily');
