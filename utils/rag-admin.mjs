#!/usr/bin/env node
/**
 * RAG Administration Utility
 * Consolidated script for managing the RAG system
 * 
 * Usage:
 *   node utils/rag-admin.mjs check      - Check system status
 *   node utils/rag-admin.mjs test       - Test vector search
 *   node utils/rag-admin.mjs populate   - Populate vector DB
 *   node utils/rag-admin.mjs reset      - Reset RAG schema
 */

import { getPostgresPool } from '../src/db/postgres.js';
import { embedText } from '../src/rag/llmClient.js';
import { getContextChunks } from '../src/rag/retrievalStructured.js';
import { cfg } from '../src/config/index.js';
import fs from 'node:fs/promises';
import path from 'node:path';

const command = process.argv[2] || 'check';

async function checkStatus() {
  console.log('🔍 RAG System Status Check\n');
  console.log('='.repeat(80));
  
  try {
    const pool = await getPostgresPool();
    
    // Check database
    const { rows } = await pool.query('SELECT COUNT(*) as total FROM rag.documents WHERE embedding IS NOT NULL');
    console.log(`✅ PostgreSQL: ${rows[0].total} documents embedded`);
    
    // Check embedding model
    const testEmbed = await embedText('test');
    console.log(`✅ Embedding Model: ${cfg.llm.embedModel} (${testEmbed.length} dimensions)`);
    
    // Check vector search
    const results = await getContextChunks('test query', 3);
    console.log(`✅ Vector Search: ${results[0]?.source === 'vector' ? 'WORKING' : 'Fallback to file search'}`);
    
    console.log('\n📊 Configuration:');
    console.log(`   RAG Enabled: ${cfg.rag.enabled}`);
    console.log(`   RAG Provider: ${cfg.rag.provider}`);
    console.log(`   Similarity Threshold: ${cfg.rag.similarityThreshold}`);
    
    console.log('\n✅ System is healthy!\n');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

async function testVectorSearch() {
  console.log('🧪 Testing Vector Search\n');
  
  const testQuery = process.argv[3] || 'How to create a reservation?';
  console.log(`Query: "${testQuery}"\n`);
  console.log('='.repeat(80));
  
  try {
    const results = await getContextChunks(testQuery, 5);
    
    console.log(`\n📊 Found ${results.length} results:\n`);
    results.forEach((result, idx) => {
      console.log(`${idx + 1}. ${result.title}`);
      console.log(`   Source: ${result.source}`);
      console.log(`   Score: ${result.score?.toFixed(4) || 'N/A'}\n`);
    });
    
    if (results[0]?.source === 'vector') {
      console.log('✅ Vector search is working!\n');
    } else {
      console.log('⚠️  Using file-based fallback\n');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

async function populateVectorDB() {
  console.log('📥 Populating Vector Database\n');
  console.log('This will take 15-20 minutes for 5,875 documents...\n');
  
  const CORPUS_DIR = 'data/rag/corpus/opera-docs';
  const BATCH_SIZE = 10;
  
  try {
    const pool = await getPostgresPool();
    
    // Get all markdown files
    const files = [];
    async function scanDir(dir) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await scanDir(fullPath);
        } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') {
          files.push(fullPath);
        }
      }
    }
    await scanDir(CORPUS_DIR);
    
    console.log(`Found ${files.length} files to process\n`);
    
    let processed = 0;
    let embedded = 0;
    
    for (let i = 0; i < files.length; i += BATCH_SIZE) {
      const batch = files.slice(i, i + BATCH_SIZE);
      
      for (const filePath of batch) {
        try {
          const content = await fs.readFile(filePath, 'utf8');
          const relativePath = path.relative(CORPUS_DIR, filePath);
          const docId = relativePath.replace(/\.md$/, '').replace(/\\/g, '/');
          
          const lines = content.split('\n');
          let title = docId;
          for (const line of lines) {
            if (line.startsWith('# ')) {
              title = line.substring(2).trim();
              break;
            }
          }
          
          const embedding = await embedText(content);
          
          await pool.query(`
            INSERT INTO rag.documents (doc_id, title, body, embedding, source, file_path)
            VALUES ($1, $2, $3, $4, $5, $6)
            ON CONFLICT (doc_id) DO UPDATE SET
              title = EXCLUDED.title,
              body = EXCLUDED.body,
              embedding = EXCLUDED.embedding,
              updated_at = CURRENT_TIMESTAMP
          `, [docId, title, content, `[${embedding.join(',')}]`, 'opera-docs', relativePath]);
          
          embedded++;
          processed++;
          
          if (processed % 50 === 0) {
            console.log(`Progress: ${processed}/${files.length} (${Math.round(processed/files.length*100)}%)`);
          }
        } catch (error) {
          console.log(`Error processing ${path.basename(filePath)}: ${error.message}`);
          processed++;
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log(`\n✅ Complete! ${embedded} documents embedded\n`);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

async function resetSchema() {
  console.log('🔄 Resetting RAG Schema\n');
  console.log('WARNING: This will delete all embeddings!\n');
  
  try {
    const pool = await getPostgresPool();
    
    console.log('Dropping existing schema...');
    await pool.query('DROP SCHEMA IF EXISTS rag CASCADE');
    console.log('✅ Schema dropped\n');
    
    console.log('Creating fresh schema...');
    const schemaSQL = await fs.readFile('sql/rag_schema_production.sql', 'utf8');
    await pool.query(schemaSQL);
    console.log('✅ Schema created\n');
    
    const { rows } = await pool.query('SELECT COUNT(*) as total FROM rag.documents');
    console.log(`📊 Documents in table: ${rows[0].total}\n`);
    
    console.log('✅ Schema reset complete!\n');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Main command router
switch (command) {
  case 'check':
    await checkStatus();
    break;
  case 'test':
    await testVectorSearch();
    break;
  case 'populate':
    await populateVectorDB();
    break;
  case 'reset':
    await resetSchema();
    break;
  default:
    console.log(`
RAG Administration Utility

Usage:
  node utils/rag-admin.mjs check      - Check system status
  node utils/rag-admin.mjs test       - Test vector search
  node utils/rag-admin.mjs populate   - Populate vector DB
  node utils/rag-admin.mjs reset      - Reset RAG schema
    `);
}

