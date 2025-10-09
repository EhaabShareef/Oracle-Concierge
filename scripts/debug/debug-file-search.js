#!/usr/bin/env node

/**
 * File Search Debug Script
 * 
 * This script debugs why the file-based search is not finding
 * OPERA documentation files when searching for "1099" related queries.
 */

import fs from 'fs/promises';
import path from 'path';
import { cfg } from '../../src/config/index.js';

console.log('🔍 File Search Debug Starting...\n');

async function debugFileSearch() {
  console.log('='.repeat(80));
  console.log('📁 STEP 1: CORPUS DIRECTORY ANALYSIS');
  console.log('='.repeat(80));
  
  const corpusDir = path.resolve(cfg.rag.corpusDir);
  console.log('Corpus directory:', corpusDir);
  
  try {
    await fs.access(corpusDir);
    console.log('✅ Corpus directory exists');
  } catch {
    console.log('❌ Corpus directory does not exist');
    return;
  }
  
  // Read all files
  const files = await fs.readdir(corpusDir);
  console.log(`Total files: ${files.length}`);
  
  // Filter markdown files
  const markdownFiles = files.filter(file => file.endsWith('.md') && file !== 'README.md');
  console.log(`Markdown files: ${markdownFiles.length}`);
  
  // Check for OPERA docs
  const operaDocFiles = markdownFiles.filter(file => 
    file.includes('OPERA_DOC_') || 
    file.toLowerCase().includes('opera') ||
    file.toLowerCase().includes('1099')
  );
  console.log(`OPERA-related files: ${operaDocFiles.length}`);
  
  if (operaDocFiles.length > 0) {
    console.log('OPERA files found:');
    operaDocFiles.forEach(file => console.log(`  - ${file}`));
  }
  
  // Check opera-docs subdirectory
  const operaDocsSubDir = path.join(corpusDir, 'opera-docs');
  try {
    await fs.access(operaDocsSubDir);
    console.log('\n✅ opera-docs subdirectory exists');
    
    const operaDocsFiles = await fs.readdir(operaDocsSubDir);
    console.log(`Files in opera-docs: ${operaDocsFiles.length}`);
    
    if (operaDocsFiles.length > 0) {
      console.log('opera-docs files:');
      operaDocsFiles.forEach(file => console.log(`  - ${file}`));
    }
  } catch {
    console.log('\n❌ opera-docs subdirectory does not exist');
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('🔍 STEP 2: SEARCH ALGORITHM TESTING');
  console.log('='.repeat(80));
  
  const testQueries = [
    '1099 FILE THRESHOLD',
    '1099 reporting',
    'Cashiering Reports',
    'OPERA 1099',
    'TRN CODES'
  ];
  
  for (const query of testQueries) {
    console.log(`\n🔎 Testing query: "${query}"`);
    console.log('-'.repeat(50));
    
    const results = await searchFiles(query, markdownFiles, corpusDir);
    
    console.log(`Found ${results.length} matches:`);
    results.forEach((result, index) => {
      console.log(`  ${index + 1}. ${result.file} (score: ${result.score.toFixed(3)})`);
      
      // Check if it's an OPERA doc
      if (result.file.includes('OPERA_DOC_') || result.content.includes('OPERA')) {
        console.log(`     ✅ This is an OPERA documentation file!`);
      }
      
      // Show content preview
      const preview = result.content.substring(0, 100).replace(/\n/g, ' ');
      console.log(`     Preview: ${preview}...`);
    });
    
    // Check if any results are from opera-docs
    const operaResults = results.filter(result => 
      result.file.includes('OPERA_DOC_') || 
      result.content.toLowerCase().includes('opera') ||
      result.content.toLowerCase().includes('1099')
    );
    
    if (operaResults.length > 0) {
      console.log(`✅ SUCCESS: Found ${operaResults.length} OPERA documentation matches!`);
    } else {
      console.log('❌ PROBLEM: No OPERA documentation found');
    }
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('📄 STEP 3: OPERA DOCS CONTENT ANALYSIS');
  console.log('='.repeat(80));
  
  // Analyze OPERA docs content
  const operaDocsDir = path.join(corpusDir, 'opera-docs');
  try {
    await fs.access(operaDocsDir);
    const operaDocsFiles = await fs.readdir(operaDocsDir);
    
    for (const file of operaDocsFiles.slice(0, 3)) { // Check first 3 files
      console.log(`\n📄 Analyzing: ${file}`);
      const filePath = path.join(operaDocsDir, file);
      const content = await fs.readFile(filePath, 'utf-8');
      
      // Check for 1099 related content
      const has1099 = content.toLowerCase().includes('1099');
      const hasThreshold = content.toLowerCase().includes('threshold');
      const hasReporting = content.toLowerCase().includes('reporting');
      const hasCashiering = content.toLowerCase().includes('cashiering');
      
      console.log(`  - Contains '1099': ${has1099 ? '✅' : '❌'}`);
      console.log(`  - Contains 'threshold': ${hasThreshold ? '✅' : '❌'}`);
      console.log(`  - Contains 'reporting': ${hasReporting ? '✅' : '❌'}`);
      console.log(`  - Contains 'cashiering': ${hasCashiering ? '✅' : '❌'}`);
      
      if (has1099 || hasThreshold || hasReporting || hasCashiering) {
        console.log('  ✅ This file should match 1099 queries!');
        
        // Show relevant content snippets
        const lines = content.split('\n');
        const relevantLines = lines.filter(line => 
          line.toLowerCase().includes('1099') ||
          line.toLowerCase().includes('threshold') ||
          line.toLowerCase().includes('reporting') ||
          line.toLowerCase().includes('cashiering')
        );
        
        if (relevantLines.length > 0) {
          console.log('  Relevant content snippets:');
          relevantLines.slice(0, 3).forEach(line => {
            console.log(`    "${line.trim()}"`);
          });
        }
      }
    }
  } catch (error) {
    console.log('Error analyzing OPERA docs:', error.message);
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('🎯 SUMMARY & RECOMMENDATIONS');
  console.log('='.repeat(80));
  
  console.log('File Search Debug Results:');
  console.log('1. Check if OPERA docs are in the expected location');
  console.log('2. Verify the search algorithm is working correctly');
  console.log('3. Check if content contains the expected keywords');
  console.log('4. Verify file naming conventions match expectations');
}

/**
 * Search files using the same algorithm as the RAG system
 */
async function searchFiles(queryText, markdownFiles, corpusDir) {
  const matches = [];
  
  for (const file of markdownFiles) {
    try {
      const filePath = path.join(corpusDir, file);
      const content = await fs.readFile(filePath, 'utf8');
      
      const score = calculateTextSimilarity(queryText, content);
      
      if (score > 0.1) { // Basic threshold
        matches.push({
          file,
          content,
          score
        });
      }
    } catch (error) {
      // Ignore file read errors
    }
  }
  
  // Sort by score and return top results
  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, 10);
}

/**
 * Calculate simple text similarity score (same as RAG system)
 */
function calculateTextSimilarity(query, text) {
  const queryWords = query.toLowerCase().split(/\s+/).filter(word => word.length > 2);
  const textWords = text.toLowerCase().split(/\s+/);
  
  if (queryWords.length === 0) return 0;
  
  let matches = 0;
  const totalWords = queryWords.length;
  
  for (const queryWord of queryWords) {
    if (textWords.some(textWord => textWord.includes(queryWord))) {
      matches++;
    }
  }
  
  return matches / totalWords;
}

// Run the debug
debugFileSearch().catch(console.error);
