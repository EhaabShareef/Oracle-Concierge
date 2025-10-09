#!/usr/bin/env node

/**
 * Vector Database Setup Script
 * 
 * This script sets up the vector database for RAG functionality:
 * 1. Installs pgvector extension (if possible)
 * 2. Creates RAG schema and tables
 * 3. Generates embeddings for existing corpus files
 * 4. Tests vector similarity search
 */

import { getPostgresPool } from '../../src/db/postgres.js';
import { cfg } from '../../src/config/index.js';
import fs from 'fs/promises';
import path from 'path';

console.log('🔧 Vector Database Setup Starting...\n');

async function setupVectorDatabase() {
  console.log('='.repeat(80));
  console.log('📋 STEP 1: INSTALL PGVECTOR EXTENSION');
  console.log('='.repeat(80));
  
  try {
    const pool = await getPostgresPool();
    console.log('✅ PostgreSQL connection successful');
    
    // Try to install pgvector extension
    try {
      await pool.query('CREATE EXTENSION IF NOT EXISTS vector');
      console.log('✅ pgvector extension installed successfully');
    } catch (error) {
      console.log('❌ Failed to install pgvector extension:', error.message);
      console.log('\n📝 MANUAL INSTALLATION REQUIRED:');
      console.log('Please install pgvector extension manually:');
      console.log('1. Download pgvector from: https://github.com/pgvector/pgvector');
      console.log('2. Install it in your PostgreSQL database');
      console.log('3. Or use a PostgreSQL version that includes pgvector (like Supabase, Neon, etc.)');
      console.log('\nFor now, RAG will use file-based search instead of vector search.');
      return;
    }
    
    // Verify extension is installed
    const { rows: extensions } = await pool.query(
      "SELECT * FROM pg_extension WHERE extname = 'vector'"
    );
    
    if (extensions.length === 0) {
      console.log('❌ pgvector extension still not available after installation attempt');
      return;
    }
    
    console.log('\n' + '='.repeat(80));
    console.log('📁 STEP 2: CREATE RAG SCHEMA');
    console.log('='.repeat(80));
    
    // Create RAG schema
    await pool.query('CREATE SCHEMA IF NOT EXISTS rag');
    console.log('✅ RAG schema created');
    
    console.log('\n' + '='.repeat(80));
    console.log('📊 STEP 3: CREATE RAG TABLES');
    console.log('='.repeat(80));
    
    // Read and execute the RAG schema
    const ragSchemaPath = path.resolve('sql/rag_schema.sql');
    const ragSchema = await fs.readFile(ragSchemaPath, 'utf-8');
    
    // Split by semicolons and execute each statement
    const statements = ragSchema.split(';').filter(stmt => stmt.trim().length > 0);
    
    for (const statement of statements) {
      try {
        await pool.query(statement);
      } catch (error) {
        // Ignore errors for existing objects
        if (!error.message.includes('already exists')) {
          console.warn('Warning executing statement:', error.message);
        }
      }
    }
    
    console.log('✅ RAG tables created');
    
    // Verify tables exist
    const { rows: tables } = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'rag'
      ORDER BY table_name
    `);
    
    console.log('Created tables:', tables.map(t => t.table_name).join(', '));
    
    console.log('\n' + '='.repeat(80));
    console.log('📄 STEP 4: LOAD CORPUS INTO DATABASE');
    console.log('='.repeat(80));
    
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    console.log('Corpus directory:', corpusDir);
    
    try {
      await fs.access(corpusDir);
    } catch {
      console.log('❌ Corpus directory does not exist:', corpusDir);
      console.log('Please run the corpus generation script first');
      return;
    }
    
    // Read all markdown files
    const files = await fs.readdir(corpusDir);
    const markdownFiles = files.filter(file => file.endsWith('.md') && file !== 'README.md');
    
    console.log(`Found ${markdownFiles.length} markdown files`);
    
    // Load documents into database
    let loadedCount = 0;
    let embeddedCount = 0;
    
    for (const file of markdownFiles.slice(0, 100)) { // Limit to first 100 files for testing
      try {
        const filePath = path.join(corpusDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        
        // Extract title from content
        const title = extractTitle(content) || file.replace('.md', '');
        
        // Determine source
        let source = 'corpus';
        if (file.includes('OPERA_DOC_')) {
          source = 'opera-docs';
        }
        
        // Insert document
        await pool.query(`
          INSERT INTO rag.documents (doc_id, title, body, source, metadata, file_size)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (doc_id) DO UPDATE SET
            title = EXCLUDED.title,
            body = EXCLUDED.body,
            source = EXCLUDED.source,
            metadata = EXCLUDED.metadata,
            file_size = EXCLUDED.file_size,
            updated_at = CURRENT_TIMESTAMP
        `, [
          file.replace('.md', ''),
          title,
          content,
          source,
          JSON.stringify({ type: 'markdown', filename: file }),
          content.length
        ]);
        
        loadedCount++;
        
        // Generate embedding (if LLM is available)
        try {
          const { embedText } = await import('../../src/rag/llmClient.js');
          const embedding = await embedText(content.substring(0, 8000)); // Limit content for embedding
          
          if (embedding && embedding.length > 0) {
            await pool.query(`
              UPDATE rag.documents 
              SET embedding = $1 
              WHERE doc_id = $2
            `, [embedding, file.replace('.md', '')]);
            
            embeddedCount++;
          }
        } catch (error) {
          console.warn(`Failed to generate embedding for ${file}:`, error.message);
        }
        
        if (loadedCount % 10 === 0) {
          console.log(`Loaded ${loadedCount} documents (${embeddedCount} with embeddings)`);
        }
        
      } catch (error) {
        console.warn(`Error loading ${file}:`, error.message);
      }
    }
    
    console.log(`\n✅ Loaded ${loadedCount} documents into database`);
    console.log(`✅ Generated embeddings for ${embeddedCount} documents`);
    
    console.log('\n' + '='.repeat(80));
    console.log('🔍 STEP 5: TEST VECTOR SEARCH');
    console.log('='.repeat(80));
    
    if (embeddedCount > 0) {
      try {
        // Test vector similarity search
        const { rows: results } = await pool.query(`
          SELECT doc_id, title, source,
                 1 - (embedding <=> (SELECT embedding FROM rag.documents WHERE embedding IS NOT NULL LIMIT 1)) as similarity
          FROM rag.documents 
          WHERE embedding IS NOT NULL
          ORDER BY embedding <=> (SELECT embedding FROM rag.documents WHERE embedding IS NOT NULL LIMIT 1)
          LIMIT 5
        `);
        
        console.log('✅ Vector similarity search working!');
        console.log('Sample results:');
        results.forEach(result => {
          console.log(`  - ${result.doc_id}: ${result.title} (similarity: ${result.similarity.toFixed(4)})`);
        });
        
        // Test OPERA docs specifically
        const { rows: operaResults } = await pool.query(`
          SELECT doc_id, title, source,
                 CASE WHEN embedding IS NOT NULL THEN 'Yes' ELSE 'No' END as has_embedding
          FROM rag.documents 
          WHERE doc_id LIKE 'OPERA_DOC_%' OR source = 'opera-docs'
          LIMIT 5
        `);
        
        console.log('\nOPERA Documentation in vector database:');
        operaResults.forEach(doc => {
          console.log(`  - ${doc.doc_id}: ${doc.title} (embedded: ${doc.has_embedding})`);
        });
        
      } catch (error) {
        console.log('❌ Vector search test failed:', error.message);
      }
    } else {
      console.log('❌ No embeddings available for testing');
    }
    
    console.log('\n' + '='.repeat(80));
    console.log('🎯 SETUP COMPLETE');
    console.log('='.repeat(80));
    
    console.log('Vector database setup status:');
    console.log('✅ pgvector extension: Installed');
    console.log('✅ RAG schema: Created');
    console.log('✅ RAG tables: Created');
    console.log(`✅ Documents loaded: ${loadedCount}`);
    console.log(`✅ Embeddings generated: ${embeddedCount}`);
    
    if (embeddedCount > 0) {
      console.log('\n🚀 Vector search is now ready!');
      console.log('The AI should now be able to access your OPERA documentation.');
    } else {
      console.log('\n⚠️ Vector search is set up but no embeddings were generated.');
      console.log('Check your LLM configuration and try again.');
    }
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  }
}

/**
 * Extract title from markdown content
 */
function extractTitle(content) {
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith('# ')) {
      return line.substring(2).trim();
    }
  }
  return null;
}

// Run the setup
setupVectorDatabase().catch(console.error);
