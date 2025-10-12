import { getPostgresPool } from '../src/db/postgres.js';
import { embedText } from '../src/rag/llmClient.js';
import { cfg } from '../src/config/index.js';

console.log('🔍 Checking Complete RAG Setup\n');
console.log('=' .repeat(80) + '\n');

async function checkSetup() {
  let allChecks = true;
  
  // 1. Check Configuration
  console.log('1️⃣  Checking Configuration');
  console.log('-'.repeat(80));
  console.log(`   RAG Enabled: ${cfg.rag.enabled}`);
  console.log(`   RAG Provider: ${cfg.rag.provider}`);
  console.log(`   RAG Schema: ${cfg.rag.schema}`);
  console.log(`   LLM Embed Model: ${cfg.llm.embedModel}`);
  console.log(`   LLM Host: ${cfg.llm.host}`);
  
  if (cfg.rag.enabled && cfg.rag.provider === 'postgres' && cfg.llm.embedModel === 'nomic-embed-text') {
    console.log('   ✅ Configuration is correct\n');
  } else {
    console.log('   ❌ Configuration issues detected\n');
    allChecks = false;
  }
  
  // 2. Check PostgreSQL Connection
  console.log('2️⃣  Checking PostgreSQL Connection');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const { rows } = await pool.query('SELECT version()');
    console.log(`   ✅ Connected to PostgreSQL`);
    console.log(`   Version: ${rows[0].version.split(',')[0]}\n`);
  } catch (error) {
    console.log(`   ❌ PostgreSQL connection failed: ${error.message}\n`);
    allChecks = false;
    return;
  }
  
  // 3. Check pgvector Extension
  console.log('3️⃣  Checking pgvector Extension');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const { rows } = await pool.query(`
      SELECT extname, extversion 
      FROM pg_extension 
      WHERE extname = 'vector'
    `);
    
    if (rows.length > 0) {
      console.log(`   ✅ pgvector extension is installed`);
      console.log(`   Version: ${rows[0].extversion}\n`);
    } else {
      console.log(`   ❌ pgvector extension not found\n`);
      allChecks = false;
    }
  } catch (error) {
    console.log(`   ❌ Error checking pgvector: ${error.message}\n`);
    allChecks = false;
  }
  
  // 4. Check RAG Schema
  console.log('4️⃣  Checking RAG Schema');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const { rows } = await pool.query(`
      SELECT schema_name 
      FROM information_schema.schemata 
      WHERE schema_name = 'rag'
    `);
    
    if (rows.length > 0) {
      console.log(`   ✅ RAG schema exists\n`);
    } else {
      console.log(`   ❌ RAG schema not found\n`);
      allChecks = false;
    }
  } catch (error) {
    console.log(`   ❌ Error checking schema: ${error.message}\n`);
    allChecks = false;
  }
  
  // 5. Check Documents Table
  console.log('5️⃣  Checking Documents Table');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    
    // Check table exists
    const tableCheck = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'rag' AND table_name = 'documents'
    `);
    
    if (tableCheck.rows.length === 0) {
      console.log(`   ❌ Documents table not found\n`);
      allChecks = false;
    } else {
      console.log(`   ✅ Documents table exists`);
      
      // Check embedding column
      const columnCheck = await pool.query(`
        SELECT 
          c.column_name,
          c.data_type,
          pgv.typname,
          pgv.typlen
        FROM information_schema.columns c
        LEFT JOIN pg_type pgv ON pgv.oid = (
          SELECT atttypid 
          FROM pg_attribute 
          WHERE attrelid = 'rag.documents'::regclass 
            AND attname = 'embedding'
        )
        WHERE c.table_schema = 'rag' 
          AND c.table_name = 'documents' 
          AND c.column_name = 'embedding'
      `);
      
      if (columnCheck.rows.length > 0) {
        console.log(`   ✅ Embedding column exists`);
        console.log(`   Type: ${columnCheck.rows[0].typname || 'vector'}`);
      }
      
      // Check document count
      const countCheck = await pool.query('SELECT COUNT(*) as total FROM rag.documents');
      console.log(`   Documents in table: ${countCheck.rows[0].total}\n`);
    }
  } catch (error) {
    console.log(`   ❌ Error checking documents table: ${error.message}\n`);
    allChecks = false;
  }
  
  // 6. Check Indexes
  console.log('6️⃣  Checking Indexes');
  console.log('-'.repeat(80));
  try {
    const pool = await getPostgresPool();
    const { rows } = await pool.query(`
      SELECT 
        indexname,
        indexdef
      FROM pg_indexes
      WHERE schemaname = 'rag' 
        AND tablename = 'documents'
        AND indexname LIKE '%embedding%'
    `);
    
    if (rows.length > 0) {
      console.log(`   ✅ Vector index exists`);
      console.log(`   Index: ${rows[0].indexname}`);
      if (rows[0].indexdef.includes('hnsw')) {
        console.log(`   Type: HNSW (fast)\n`);
      } else if (rows[0].indexdef.includes('ivfflat')) {
        console.log(`   Type: IVFFlat\n`);
      }
    } else {
      console.log(`   ⚠️  No vector index found (will use sequential scan)\n`);
    }
  } catch (error) {
    console.log(`   ❌ Error checking indexes: ${error.message}\n`);
  }
  
  // 7. Test Ollama Connection
  console.log('7️⃣  Checking Ollama Connection');
  console.log('-'.repeat(80));
  try {
    const response = await fetch(`${cfg.llm.host}/api/tags`);
    if (response.ok) {
      const data = await response.json();
      console.log(`   ✅ Ollama is running`);
      console.log(`   Available models: ${data.models.length}`);
      
      const nomicModel = data.models.find(m => m.name.includes('nomic-embed-text'));
      if (nomicModel) {
        console.log(`   ✅ nomic-embed-text is available\n`);
      } else {
        console.log(`   ❌ nomic-embed-text not found\n`);
        allChecks = false;
      }
    } else {
      console.log(`   ❌ Ollama connection failed\n`);
      allChecks = false;
    }
  } catch (error) {
    console.log(`   ❌ Error connecting to Ollama: ${error.message}\n`);
    allChecks = false;
  }
  
  // 8. Test Embedding Generation
  console.log('8️⃣  Testing Embedding Generation');
  console.log('-'.repeat(80));
  try {
    console.log('   Generating test embedding...');
    const testEmbedding = await embedText('This is a test for OPERA hotel reservations');
    
    if (testEmbedding && Array.isArray(testEmbedding)) {
      console.log(`   ✅ Embedding generated successfully`);
      console.log(`   Dimensions: ${testEmbedding.length}`);
      
      if (testEmbedding.length === 768) {
        console.log(`   ✅ Correct dimensions for nomic-embed-text\n`);
      } else {
        console.log(`   ⚠️  Unexpected dimensions (expected 768, got ${testEmbedding.length})\n`);
      }
    } else {
      console.log(`   ❌ Invalid embedding generated\n`);
      allChecks = false;
    }
  } catch (error) {
    console.log(`   ❌ Error generating embedding: ${error.message}\n`);
    allChecks = false;
  }
  
  // 9. Check Corpus Files
  console.log('9️⃣  Checking Corpus Files');
  console.log('-'.repeat(80));
  try {
    const fs = await import('node:fs/promises');
    const corpusPath = 'data/rag/corpus/opera-docs';
    
    try {
      await fs.access(corpusPath);
      
      // Count markdown files recursively
      let fileCount = 0;
      async function countFiles(dir) {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
          const fullPath = `${dir}/${entry.name}`;
          if (entry.isDirectory()) {
            await countFiles(fullPath);
          } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') {
            fileCount++;
          }
        }
      }
      
      await countFiles(corpusPath);
      console.log(`   ✅ Corpus directory exists`);
      console.log(`   Markdown files found: ${fileCount}\n`);
    } catch {
      console.log(`   ❌ Corpus directory not found\n`);
      allChecks = false;
    }
  } catch (error) {
    console.log(`   ❌ Error checking corpus: ${error.message}\n`);
  }
  
  // Final Summary
  console.log('=' .repeat(80));
  if (allChecks) {
    console.log('\n✅ ALL CHECKS PASSED! System is ready for population.\n');
    console.log('🚀 Next step: Run populate-with-nomic.mjs to populate the database\n');
  } else {
    console.log('\n❌ SOME CHECKS FAILED! Please fix the issues above before proceeding.\n');
  }
}

checkSetup().catch(error => {
  console.error('\n💥 Fatal error during setup check:', error.message);
  console.error(error.stack);
});

