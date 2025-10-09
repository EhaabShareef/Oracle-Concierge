#!/usr/bin/env node

/**
 * RAG Debug Script
 * 
 * This script debugs the RAG (Retrieval-Augmented Generation) system
 * to understand why the AI is not accessing OPERA documentation files.
 * 
 * It will trace:
 * 1. RAG configuration and status
 * 2. Corpus directory contents
 * 3. File search process
 * 4. Vector search (if enabled)
 * 5. Document retrieval for specific queries
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Add src to path for imports
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// Import RAG modules
import { cfg } from '../../src/config/index.js';
import { getOperationalContext, getContextChunks } from '../../src/rag/retrieval.js';
import { checkLLMAvailability, embedText } from '../../src/rag/llmClient.js';

console.log('🔍 RAG Debug Script Starting...\n');

async function debugRAG() {
  console.log('='.repeat(80));
  console.log('📋 STEP 1: RAG CONFIGURATION');
  console.log('='.repeat(80));
  
  console.log('RAG Enabled:', cfg.rag.enabled);
  console.log('RAG Provider:', cfg.rag.provider);
  console.log('Corpus Directory:', cfg.rag.corpusDir);
  console.log('Max Chunks:', cfg.rag.maxChunks);
  console.log('Similarity Threshold:', cfg.rag.similarityThreshold);
  
  console.log('\n' + '='.repeat(80));
  console.log('📁 STEP 2: CORPUS DIRECTORY ANALYSIS');
  console.log('='.repeat(80));
  
  const corpusDir = path.resolve(cfg.rag.corpusDir);
  console.log('Absolute Corpus Path:', corpusDir);
  
  try {
    const corpusExists = await fs.access(corpusDir).then(() => true).catch(() => false);
    console.log('Corpus Directory Exists:', corpusExists);
    
    if (corpusExists) {
      const contents = await fs.readdir(corpusDir);
      console.log('Total Files in Corpus:', contents.length);
      
      // Check for OPERA docs subdirectory
      const operaDocsDir = path.join(corpusDir, 'opera-docs');
      const operaDocsExists = await fs.access(operaDocsDir).then(() => true).catch(() => false);
      console.log('OPERA Docs Directory Exists:', operaDocsExists);
      
      if (operaDocsExists) {
        const operaDocsFiles = await fs.readdir(operaDocsDir);
        console.log('OPERA Docs Files:', operaDocsFiles);
        
        // Show content of first OPERA doc
        if (operaDocsFiles.length > 0) {
          const firstDoc = path.join(operaDocsDir, operaDocsFiles[0]);
          const content = await fs.readFile(firstDoc, 'utf-8');
          console.log(`\n📄 Sample Content from ${operaDocsFiles[0]}:`);
          console.log('-'.repeat(60));
          console.log(content.substring(0, 500) + '...');
          console.log('-'.repeat(60));
        }
      }
      
      // Show file types breakdown
      const fileTypes = {};
      contents.forEach(file => {
        const ext = path.extname(file);
        fileTypes[ext] = (fileTypes[ext] || 0) + 1;
      });
      console.log('\nFile Types Breakdown:', fileTypes);
      
      // Show first 10 files
      console.log('\nFirst 10 Files:', contents.slice(0, 10));
    }
  } catch (error) {
    console.error('Error reading corpus directory:', error.message);
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('🤖 STEP 3: LLM AVAILABILITY');
  console.log('='.repeat(80));
  
  try {
    const llmAvailable = await checkLLMAvailability();
    console.log('LLM Available:', llmAvailable);
    
    if (llmAvailable) {
      console.log('Testing embedding generation...');
      const testEmbedding = await embedText('1099 reporting OPERA');
      console.log('Test Embedding Generated:', testEmbedding ? 'Yes' : 'No');
      console.log('Embedding Length:', testEmbedding ? testEmbedding.length : 'N/A');
    }
  } catch (error) {
    console.error('LLM Error:', error.message);
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('🔍 STEP 4: DOCUMENT RETRIEVAL TESTING');
  console.log('='.repeat(80));
  
  const testQueries = [
    '1099 FILE THRESHOLD setting',
    '1099 reporting OPERA',
    'Cashiering Reports 1099',
    'OPERA 1099 export file format',
    '1099 TRN CODES eligibility'
  ];
  
  for (const query of testQueries) {
    console.log(`\n🔎 Testing Query: "${query}"`);
    console.log('-'.repeat(50));
    
    try {
      const contextDocs = await getOperationalContext(query);
      console.log(`Found ${contextDocs.length} context documents`);
      
      contextDocs.forEach((doc, index) => {
        console.log(`${index + 1}. ${doc.title}`);
        console.log(`   Source: ${doc.source}`);
        console.log(`   Score: ${doc.score}`);
        console.log(`   Priority: ${doc.priority}`);
        console.log(`   Content Preview: ${doc.body.substring(0, 100)}...`);
        
        // Check if this is from OPERA docs
        if (doc.title.includes('OPERA_DOC') || doc.source === 'opera-docs') {
          console.log('   ✅ THIS IS FROM OPERA DOCUMENTATION!');
        }
      });
      
      // Check if any docs are from opera-docs
      const operaDocs = contextDocs.filter(doc => 
        doc.title.includes('OPERA_DOC') || 
        doc.source === 'opera-docs' ||
        doc.body.includes('1099 Reporting') ||
        doc.body.includes('FILE THRESHOLD')
      );
      
      if (operaDocs.length > 0) {
        console.log(`✅ SUCCESS: Found ${operaDocs.length} OPERA documentation matches!`);
      } else {
        console.log('❌ PROBLEM: No OPERA documentation found in results');
      }
      
    } catch (error) {
      console.error('Error retrieving documents:', error.message);
    }
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('📊 STEP 5: FILE SEARCH DEBUGGING');
  console.log('='.repeat(80));
  
  // Import and test the file search directly
  try {
    const { getFileBasedContextChunks } = await import('../../src/rag/retrieval.js');
    console.log('Testing file-based search directly...');
    
    const fileResults = await getFileBasedContextChunks('1099 reporting', 10);
    console.log(`File search found ${fileResults.length} results`);
    
    fileResults.forEach((doc, index) => {
      console.log(`${index + 1}. ${doc.title}`);
      console.log(`   From: ${doc.source}`);
      if (doc.title.includes('OPERA_DOC')) {
        console.log('   ✅ OPERA DOC FOUND!');
      }
    });
    
  } catch (error) {
    console.error('File search error:', error.message);
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('🎯 SUMMARY & RECOMMENDATIONS');
  console.log('='.repeat(80));
  
  console.log('Debug completed. Check the output above for:');
  console.log('1. RAG configuration status');
  console.log('2. Corpus directory contents');
  console.log('3. OPERA docs availability');
  console.log('4. Document retrieval results');
  console.log('5. File search functionality');
  console.log('\nIf OPERA docs are not being found, the issue is likely:');
  console.log('- Files not in the expected location');
  console.log('- File naming convention mismatch');
  console.log('- Search algorithm not matching content');
  console.log('- Vector search vs file search priority');
}

// Run the debug
debugRAG().catch(console.error);
