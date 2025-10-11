import { getPostgresPool } from './src/db/postgres.js';
import fs from 'node:fs/promises';

async function setupRAGSchema() {
  console.log('🚀 Setting up RAG Schema with pgvector Support\n');
  
  try {
    const pool = await getPostgresPool();
    console.log('✅ Connected to PostgreSQL');
    
    // Read the RAG schema SQL file
    const schemaSQL = await fs.readFile('sql/rag_schema_production.sql', 'utf8');
    console.log('📄 Loaded RAG schema SQL');
    
    // Execute the schema creation
    console.log('🔧 Creating RAG schema and tables...');
    await pool.query(schemaSQL);
    console.log('✅ RAG schema created successfully');
    
    // Verify the setup
    console.log('\n🔍 Verifying setup...');
    
    // Check schema exists
    const schemaCheck = await pool.query(`
      SELECT schema_name 
      FROM information_schema.schemata 
      WHERE schema_name = 'rag'
    `);
    
    if (schemaCheck.rows.length > 0) {
      console.log('✅ RAG schema verified');
    }
    
    // Check if pgvector extension is available
    try {
      const vectorCheck = await pool.query('SELECT * FROM pg_extension WHERE extname = \'vector\'');
      if (vectorCheck.rows.length > 0) {
        console.log('✅ pgvector extension is active');
      } else {
        console.log('⚠️  pgvector extension not found');
      }
    } catch (error) {
      console.log('⚠️  Error checking pgvector:', error.message);
    }
    
    // Check documents table
    const tableCheck = await pool.query(`
      SELECT COUNT(*) as total_docs
      FROM rag.documents
    `);
    
    console.log(`📊 Documents table ready (${tableCheck.rows[0].total_docs} documents)`);
    
    console.log('\n🎯 RAG Schema Setup Complete!');
    console.log('💡 Next step: Run populate-vector-db.mjs to populate with OPERA docs');
    
  } catch (error) {
    console.log(`❌ Error setting up RAG schema: ${error.message}`);
    console.log('Stack trace:', error.stack);
  }
}

setupRAGSchema().catch(console.error);
