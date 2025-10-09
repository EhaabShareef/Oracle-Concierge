import { ingestOperaDocumentation, getIngestionStatus } from '../../src/training/operaDocIngestion.js';

/**
 * Test OPERA Documentation Ingestion
 * 
 * This script tests the documentation crawler with a small sample
 */

async function testIngestion() {
  console.log('🧪 Testing OPERA Documentation Ingestion');
  console.log('='.repeat(60));
  console.log('');

  try {
    // Check initial status
    console.log('📊 Checking initial status...');
    const initialStatus = await getIngestionStatus();
    console.log('Initial status:', initialStatus);
    console.log('');

    // Run a small test ingestion
    console.log('🚀 Starting test ingestion (10 pages max)...');
    console.log('This will take approximately 10-15 seconds...');
    console.log('');

    const result = await ingestOperaDocumentation({
      maxPages: 10,
      maxDepth: 2,
      delayMs: 500,
      resumeFromProgress: false
    });

    console.log('');
    console.log('✅ Test ingestion completed!');
    console.log('');
    console.log('📊 Results:', result);
    console.log('');

    // Check final status
    console.log('📊 Checking final status...');
    const finalStatus = await getIngestionStatus();
    console.log('Final status:', finalStatus);
    console.log('');

    console.log('🎉 Test completed successfully!');
    console.log('');
    console.log('Next steps:');
    console.log('1. Check data/rag/corpus/opera-docs/ for generated files');
    console.log('2. Run full ingestion from the UI for complete documentation');
    console.log('3. Test LLM responses with OPERA workflow questions');

  } catch (error) {
    console.error('');
    console.error('❌ Test failed:', error.message);
    console.error('');
    console.error('Troubleshooting:');
    console.error('- Check internet connection');
    console.error('- Verify OPERA documentation URL is accessible');
    console.error('- Check that cheerio is installed: npm install cheerio');
    console.error('- Review error details above');
    process.exit(1);
  }
}

console.log('');
testIngestion();
