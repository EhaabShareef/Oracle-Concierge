import { getPostgresPool } from './src/db/postgres.js';
import fs from 'node:fs/promises';

async function setupRAGSimple() {
  console.log('🚀 Setting up RAG System (File-based Vector Search)\n');
  
  try {
    const pool = await getPostgresPool();
    console.log('✅ Connected to PostgreSQL');
    
    // Create simple RAG schema without pgvector
    const schemaSQL = `
      -- Create RAG schema
      CREATE SCHEMA IF NOT EXISTS rag;
      
      -- Documents table for storing OPERA documentation
      CREATE TABLE IF NOT EXISTS rag.documents (
          id SERIAL PRIMARY KEY,
          doc_id VARCHAR(255) UNIQUE NOT NULL,
          title VARCHAR(500) NOT NULL,
          body TEXT NOT NULL,
          embedding_json TEXT, -- Store embeddings as JSON
          source VARCHAR(100) DEFAULT 'opera-docs',
          metadata JSONB DEFAULT '{}',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          file_path TEXT,
          topic VARCHAR(100),
          category VARCHAR(100),
          priority REAL DEFAULT 1.0
      );
      
      -- Indexes for performance
      CREATE INDEX IF NOT EXISTS documents_source_idx ON rag.documents (source);
      CREATE INDEX IF NOT EXISTS documents_topic_idx ON rag.documents (topic);
      CREATE INDEX IF NOT EXISTS documents_category_idx ON rag.documents (category);
      CREATE INDEX IF NOT EXISTS documents_priority_idx ON rag.documents (priority DESC);
      CREATE INDEX IF NOT EXISTS documents_title_idx ON rag.documents USING GIN (to_tsvector('english', title));
      CREATE INDEX IF NOT EXISTS documents_body_idx ON rag.documents USING GIN (to_tsvector('english', body));
      
      -- Query logs table
      CREATE TABLE IF NOT EXISTS rag.query_logs (
          id SERIAL PRIMARY KEY,
          query_text TEXT NOT NULL,
          results_count INTEGER DEFAULT 0,
          execution_time_ms INTEGER,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE INDEX IF NOT EXISTS query_logs_created_at_idx ON rag.query_logs (created_at);
    `;
    
    console.log('🔧 Creating RAG schema and tables...');
    await pool.query(schemaSQL);
    console.log('✅ RAG schema created successfully');
    
    // Check if documents exist
    const stats = await pool.query(`
      SELECT COUNT(*) as total_docs
      FROM rag.documents 
      WHERE source = 'opera-docs'
    `);
    
    console.log(`📊 Current documents: ${stats.rows[0].total_docs}`);
    
    if (stats.rows[0].total_docs === 0) {
      console.log('\n💡 Next step: Run populate-vector-db.mjs to add your OPERA documentation');
    } else {
      console.log('✅ RAG system is ready with existing documents');
    }
    
    console.log('\n🎯 RAG Setup Complete!');
    console.log('💡 This uses file-based search with embedding storage - no pgvector needed!');
    
  } catch (error) {
    console.log(`❌ Error setting up RAG: ${error.message}`);
  }
}

setupRAGSimple().catch(console.error);
