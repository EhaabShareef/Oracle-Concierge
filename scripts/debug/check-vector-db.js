#!/usr/bin/env node

/**
 * Vector Database Check Script
 * 
 * This script checks if the vector database is properly set up
 * and contains the OPERA documentation embeddings.
 */

import { getPostgresPool } from '../../src/db/postgres.js';
import { cfg } from '../../src/config/index.js';

console.log('🔍 Vector Database Check Starting...\n');

async function checkVectorDatabase() {
  console.log('='.repeat(80));
  console.log('📋 STEP 1: DATABASE CONNECTION');
  console.log('='.repeat(80));
  
  try {
    const pool = await getPostgresPool();
    console.log('✅ PostgreSQL connection successful');
    
    // Check if pgvector extension is installed
    console.log('\n' + '='.repeat(80));
    console.log('🔧 STEP 2: PGVECTOR EXTENSION');
    console.log('='.repeat(80));
    
    const { rows: extensions } = await pool.query(
      "SELECT * FROM pg_extension WHERE extname = 'vector'"
    );
    
    if (extensions.length > 0) {
      console.log('✅ pgvector extension is installed');
      console.log('Extension details:', extensions[0]);
    } else {
      console.log('❌ pgvector extension is NOT installed');
      console.log('This is required for vector similarity search');
      return;
    }
    
    // Check if RAG schema exists
    console.log('\n' + '='.repeat(80));
    console.log('📁 STEP 3: RAG SCHEMA');
    console.log('='.repeat(80));
    
    const { rows: schemas } = await pool.query(
      "SELECT schema_name FROM information_schema.schemata WHERE schema_name = 'rag'"
    );
    
    if (schemas.length > 0) {
      console.log('✅ RAG schema exists');
    } else {
      console.log('❌ RAG schema does NOT exist');
      console.log('Need to run the RAG schema migration');
      return;
    }
    
    // Check RAG tables
    console.log('\n' + '='.repeat(80));
    console.log('📊 STEP 4: RAG TABLES');
    console.log('='.repeat(80));
    
    const { rows: tables } = await pool.query(`
      SELECT table_name, table_type 
      FROM information_schema.tables 
      WHERE table_schema = 'rag'
      ORDER BY table_name
    `);
    
    console.log('RAG Tables:');
    tables.forEach(table => {
      console.log(`  - ${table.table_name} (${table.table_type})`);
    });
    
    // Check documents table structure
    if (tables.some(t => t.table_name === 'documents')) {
      console.log('\n' + '='.repeat(80));
      console.log('📄 STEP 5: DOCUMENTS TABLE');
      console.log('='.repeat(80));
      
      const { rows: columns } = await pool.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns 
        WHERE table_schema = 'rag' AND table_name = 'documents'
        ORDER BY ordinal_position
      `);
      
      console.log('Documents table columns:');
      columns.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type} (${col.is_nullable === 'YES' ? 'nullable' : 'not null'})`);
      });
      
      // Check if embedding column exists and has correct type
      const embeddingCol = columns.find(col => col.column_name === 'embedding');
      if (embeddingCol) {
        console.log(`\n✅ Embedding column exists: ${embeddingCol.data_type}`);
      } else {
        console.log('\n❌ Embedding column does NOT exist');
      }
      
      // Count documents
      const { rows: docCount } = await pool.query('SELECT COUNT(*) as total FROM rag.documents');
      console.log(`\nTotal documents in database: ${docCount[0].total}`);
      
      // Count documents with embeddings
      const { rows: embeddedCount } = await pool.query('SELECT COUNT(*) as total FROM rag.documents WHERE embedding IS NOT NULL');
      console.log(`Documents with embeddings: ${embeddedCount[0].total}`);
      
      // Check for OPERA docs
      const { rows: operaDocs } = await pool.query(`
        SELECT COUNT(*) as total, 
               COUNT(CASE WHEN source = 'opera-docs' THEN 1 END) as opera_docs,
               COUNT(CASE WHEN doc_id LIKE 'OPERA_DOC_%' THEN 1 END) as opera_doc_ids
        FROM rag.documents
      `);
      
      console.log(`\nOPERA Documentation Analysis:`);
      console.log(`  - Total documents: ${operaDocs[0].total}`);
      console.log(`  - Documents with source='opera-docs': ${operaDocs[0].opera_docs}`);
      console.log(`  - Documents with doc_id LIKE 'OPERA_DOC_%': ${operaDocs[0].opera_doc_ids}`);
      
      // Show sample OPERA docs
      const { rows: sampleOperaDocs } = await pool.query(`
        SELECT doc_id, title, source, 
               CASE WHEN embedding IS NOT NULL THEN 'Yes' ELSE 'No' END as has_embedding
        FROM rag.documents 
        WHERE doc_id LIKE 'OPERA_DOC_%' OR source = 'opera-docs'
        LIMIT 5
      `);
      
      if (sampleOperaDocs.length > 0) {
        console.log('\nSample OPERA Documentation:');
        sampleOperaDocs.forEach(doc => {
          console.log(`  - ${doc.doc_id}: ${doc.title} (source: ${doc.source}, embedded: ${doc.has_embedding})`);
        });
      } else {
        console.log('\n❌ No OPERA documentation found in database');
      }
      
      // Test vector similarity search
      console.log('\n' + '='.repeat(80));
      console.log('🔍 STEP 6: VECTOR SEARCH TEST');
      console.log('='.repeat(80));
      
      if (embeddedCount[0].total > 0) {
        try {
          // Try a simple vector search
          const { rows: vectorResults } = await pool.query(`
            SELECT doc_id, title, source,
                   1 - (embedding <=> (SELECT embedding FROM rag.documents WHERE embedding IS NOT NULL LIMIT 1)) as similarity
            FROM rag.documents 
            WHERE embedding IS NOT NULL
            ORDER BY embedding <=> (SELECT embedding FROM rag.documents WHERE embedding IS NOT NULL LIMIT 1)
            LIMIT 3
          `);
          
          console.log('✅ Vector similarity search works');
          console.log('Sample vector search results:');
          vectorResults.forEach(result => {
            console.log(`  - ${result.doc_id}: ${result.title} (similarity: ${result.similarity.toFixed(4)})`);
          });
          
        } catch (error) {
          console.log('❌ Vector similarity search failed:', error.message);
        }
      } else {
        console.log('❌ No embeddings available for vector search test');
      }
      
    } else {
      console.log('\n❌ Documents table does NOT exist');
    }
    
    // Check if RAG functions exist
    console.log('\n' + '='.repeat(80));
    console.log('⚙️ STEP 7: RAG FUNCTIONS');
    console.log('='.repeat(80));
    
    const { rows: functions } = await pool.query(`
      SELECT routine_name, routine_type
      FROM information_schema.routines 
      WHERE routine_schema = 'rag'
      ORDER BY routine_name
    `);
    
    if (functions.length > 0) {
      console.log('RAG Functions:');
      functions.forEach(func => {
        console.log(`  - ${func.routine_name} (${func.routine_type})`);
      });
    } else {
      console.log('❌ No RAG functions found');
    }
    
    // Summary
    console.log('\n' + '='.repeat(80));
    console.log('🎯 SUMMARY & RECOMMENDATIONS');
    console.log('='.repeat(80));
    
    console.log('Vector Database Status:');
    console.log('1. pgvector extension:', extensions.length > 0 ? '✅ Installed' : '❌ Missing');
    console.log('2. RAG schema:', schemas.length > 0 ? '✅ Exists' : '❌ Missing');
    console.log('3. Documents table:', tables.some(t => t.table_name === 'documents') ? '✅ Exists' : '❌ Missing');
    console.log('4. OPERA docs loaded:', embeddedCount[0].total > 0 ? '✅ Yes' : '❌ No');
    
    if (embeddedCount[0].total === 0) {
      console.log('\n🔧 NEXT STEPS:');
      console.log('1. Run the corpus generation script to create markdown files');
      console.log('2. Run the embedding script to generate vector embeddings');
      console.log('3. Insert documents into the RAG database');
    }
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

// Run the check
checkVectorDatabase().catch(console.error);
