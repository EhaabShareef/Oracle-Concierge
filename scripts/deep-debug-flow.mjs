/**
 * Deep Debug: Complete Chatbot Flow Analysis
 * 
 * This script traces a query from start to finish:
 * 1. Frontend Chat.jsx sends query
 * 2. Backend /api/chat/llm receives it
 * 3. RAG retrieval gets context
 * 4. LLM generates response
 */

import { cfg } from '../src/config/index.js';
import { getPostgresPool } from '../src/db/postgres.js';
import { embedText } from '../src/rag/llmClient.js';

console.log('🔍 DEEP DEBUG: Complete Chatbot Flow\n');
console.log('='.repeat(80));
console.log('Testing Query: "How to create a new reservation with sharers?"\n');

const TEST_QUERY = "How to create a new reservation with sharers?";

async function deepDebug() {
  console.log('STEP 1: Configuration Verification');
  console.log('-'.repeat(80));
  console.log('Environment Variables:');
  console.log(`  RAG_ENABLED: ${process.env.RAG_ENABLED}`);
  console.log(`  RAG_VECTOR_PROVIDER: ${process.env.RAG_VECTOR_PROVIDER}`);
  console.log(`  RAG_VECTOR_SCHEMA: ${process.env.RAG_VECTOR_SCHEMA}`);
  console.log(`  LLM_EMBED_MODEL: ${process.env.LLM_EMBED_MODEL}`);
  console.log('');
  console.log('Parsed Configuration:');
  console.log(`  cfg.rag.enabled: ${cfg.rag.enabled}`);
  console.log(`  cfg.rag.provider: ${cfg.rag.provider}`);
  console.log(`  cfg.rag.schema: ${cfg.rag.schema}`);
  console.log(`  cfg.llm.embedModel: ${cfg.llm.embedModel}`);
  console.log(`  cfg.rag.similarityThreshold: ${cfg.rag.similarityThreshold}`);
  
  const configOK = cfg.rag.enabled && cfg.rag.provider === 'postgres';
  console.log(`\n  Status: ${configOK ? '✅ PASS' : '❌ FAIL'}\n`);
  
  console.log('STEP 2: Database Connection');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const { rows } = await pool.query('SELECT COUNT(*) as total FROM rag.documents');
    console.log(`  Documents in database: ${rows[0].total}`);
    console.log(`  Status: ✅ PASS\n`);
  } catch (error) {
    console.log(`  Status: ❌ FAIL - ${error.message}\n`);
    return;
  }
  
  console.log('STEP 3: Embedding Generation');
  console.log('-'.repeat(80));
  try {
    const startTime = Date.now();
    const embedding = await embedText(TEST_QUERY);
    const duration = Date.now() - startTime;
    console.log(`  Model: ${cfg.llm.embedModel}`);
    console.log(`  Dimensions: ${embedding.length}`);
    console.log(`  Generation time: ${duration}ms`);
    console.log(`  Status: ✅ PASS\n`);
  } catch (error) {
    console.log(`  Status: ❌ FAIL - ${error.message}\n`);
    return;
  }
  
  console.log('STEP 4: Direct Vector Search (PostgreSQL)');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const embedding = await embedText(TEST_QUERY);
    
    const result = await pool.query(`
      SELECT 
        doc_id,
        title,
        1 - (embedding <=> $1::vector) AS similarity
      FROM rag.documents
      WHERE 1 - (embedding <=> $1::vector) > $2
      ORDER BY embedding <=> $1::vector
      LIMIT 5
    `, [`[${embedding.join(',')}]`, cfg.rag.similarityThreshold]);
    
    console.log(`  Results found: ${result.rows.length}`);
    result.rows.forEach((row, idx) => {
      console.log(`    ${idx + 1}. ${row.title} (${row.similarity.toFixed(4)})`);
    });
    console.log(`  Status: ${result.rows.length > 0 ? '✅ PASS' : '❌ FAIL'}\n`);
  } catch (error) {
    console.log(`  Status: ❌ FAIL - ${error.message}\n`);
    return;
  }
  
  console.log('STEP 5: Testing retrievalStructured.js');
  console.log('-'.repeat(80));
  console.log('  Loading module...');
  
  try {
    const { getContextChunks } = await import('../src/rag/retrievalStructured.js');
    console.log('  ✅ Module loaded');
    
    console.log('  Calling getContextChunks...');
    const chunks = await getContextChunks(TEST_QUERY, 5);
    
    console.log(`  Results returned: ${chunks.length}`);
    if (chunks.length > 0) {
      console.log(`  First result source: ${chunks[0].source}`);
      console.log(`  First result title: ${chunks[0].title || chunks[0].docId}`);
      
      if (chunks[0].source === 'vector') {
        console.log(`  Status: ✅ PASS - Using vector search!\n`);
      } else {
        console.log(`  Status: ⚠️  WARN - Falling back to file search\n`);
        console.log('  Investigating why...\n');
        
        // Let's check the actual code
        console.log('STEP 6: Analyzing retrievalStructured.js Code');
        console.log('-'.repeat(80));
        
        const fs = await import('node:fs/promises');
        const code = await fs.readFile('./src/rag/retrievalStructured.js', 'utf8');
        
        // Check the getContextChunks function
        const hasVectorCheck = code.includes("cfg.rag.provider === 'postgres'");
        const callsVectorFunction = code.includes('getVectorContextChunks');
        
        console.log(`  Code checks for postgres provider: ${hasVectorCheck ? '✅' : '❌'}`);
        console.log(`  Code calls vector function: ${callsVectorFunction ? '✅' : '❌'}`);
        
        // Extract the relevant section
        const lines = code.split('\n');
        const startIdx = lines.findIndex(l => l.includes('export async function getContextChunks'));
        if (startIdx !== -1) {
          console.log('\n  getContextChunks function (first 20 lines):');
          for (let i = startIdx; i < Math.min(startIdx + 20, lines.length); i++) {
            console.log(`    ${i + 1}: ${lines[i]}`);
          }
        }
      }
    } else {
      console.log(`  Status: ❌ FAIL - No results returned\n`);
    }
  } catch (error) {
    console.log(`  Status: ❌ FAIL - ${error.message}`);
    console.log(`  Stack: ${error.stack}\n`);
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('DEBUG COMPLETE');
  console.log('='.repeat(80));
}

deepDebug().catch(error => {
  console.error('\n💥 Fatal error:', error.message);
  console.error(error.stack);
});

