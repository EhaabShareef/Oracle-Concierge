#!/usr/bin/env node

/**
 * Test OPERA Docs Ingestion
 * 
 * This script tests the enhanced ingestion system with a small subset of files
 * to verify everything is working before running the full process.
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INPUT_DIR = path.resolve(__dirname, 'data/opera-docs-input/_Grouped');
const OUTPUT_DIR = path.resolve(__dirname, 'data/rag/corpus/opera-docs');
const TEST_LIMIT = 5; // Process only 5 files for testing

console.log('🧪 Testing OPERA Docs Ingestion System');
console.log('='.repeat(50));
console.log(`Input Directory: ${INPUT_DIR}`);
console.log(`Output Directory: ${OUTPUT_DIR}`);
console.log(`Test Limit: ${TEST_LIMIT} files`);
console.log('='.repeat(50));
console.log('');

async function testIngestion() {
  try {
    // Check if input directory exists
    try {
      await fs.access(INPUT_DIR);
      console.log('✅ Input directory exists');
    } catch (error) {
      console.log('❌ Input directory not found:', INPUT_DIR);
      return;
    }

    // Create output directory
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    console.log('✅ Output directory created');

    // Count total files
    const totalFiles = await countFiles(INPUT_DIR);
    console.log(`📊 Found ${totalFiles} total files in input directory`);

    // Process a few test files
    let processed = 0;
    const testFiles = await getTestFiles(INPUT_DIR, TEST_LIMIT);
    
    console.log(`\n🔄 Processing ${testFiles.length} test files...`);
    console.log('');

    for (const file of testFiles) {
      try {
        console.log(`Processing: ${file.relativePath}`);
        
        // Read file content
        const content = await fs.readFile(file.fullPath, 'utf-8');
        
        // Extract metadata
        const pathParts = file.relativePath.split(path.sep);
        const topic = pathParts[0] || 'General';
        const category = pathParts[1] || 'General';
        const filename = path.basename(file.fullPath, '.md');
        
        // Create enhanced document
        const enhancedDoc = createEnhancedDocument(topic, category, filename, content, file.relativePath);
        
        // Save to output
        const outputPath = path.join(OUTPUT_DIR, path.basename(file.fullPath));
        await fs.writeFile(outputPath, enhancedDoc);
        
        processed++;
        console.log(`✅ Processed: ${filename} (${processed}/${testFiles.length})`);
        
      } catch (error) {
        console.log(`❌ Error processing ${file.relativePath}:`, error.message);
      }
    }

    console.log('');
    console.log('='.repeat(50));
    console.log(`✅ Test completed: ${processed}/${testFiles.length} files processed`);
    console.log(`📁 Output directory: ${OUTPUT_DIR}`);
    console.log('='.repeat(50));

    // List output files
    const outputFiles = await fs.readdir(OUTPUT_DIR);
    const mdFiles = outputFiles.filter(f => f.endsWith('.md'));
    console.log(`\n📄 Generated files (${mdFiles.length}):`);
    mdFiles.forEach(file => console.log(`  - ${file}`));

  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

async function countFiles(dir) {
  let count = 0;
  
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        count += await countFiles(path.join(dir, entry.name));
      } else if (entry.name.endsWith('.md')) {
        count++;
      }
    }
  } catch (error) {
    console.warn(`Could not read directory ${dir}:`, error.message);
  }
  
  return count;
}

async function getTestFiles(dir, limit) {
  const files = [];
  
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (files.length >= limit) break;
      
      if (entry.isDirectory()) {
        const subFiles = await getTestFiles(path.join(dir, entry.name), limit - files.length);
        files.push(...subFiles);
      } else if (entry.name.endsWith('.md')) {
        files.push({
          fullPath: path.join(dir, entry.name),
          relativePath: path.relative(INPUT_DIR, path.join(dir, entry.name))
        });
      }
    }
  } catch (error) {
    console.warn(`Could not read directory ${dir}:`, error.message);
  }
  
  return files.slice(0, limit);
}

function createEnhancedDocument(topic, category, filename, content, sourcePath) {
  const lines = [];
  
  // Header with metadata
  lines.push(`# ${filename.replace(/_/g, ' ')}`);
  lines.push('');
  lines.push(`**Topic**: ${topic}`);
  lines.push(`**Category**: ${category}`);
  lines.push(`**Source**: ${sourcePath}`);
  lines.push(`**Generated**: ${new Date().toISOString()}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  
  // Add priority boost information
  lines.push('## RAG Configuration');
  lines.push('');
  lines.push('- **Priority**: Highest (1.0) - OPERA Documentation');
  lines.push('- **Search Methods**: File-based + Vector search');
  lines.push('- **Category**: OPERA User Guide');
  lines.push('- **Topic**: ' + topic);
  lines.push('');
  lines.push('---');
  lines.push('');
  
  // Original content
  lines.push('## Documentation Content');
  lines.push('');
  lines.push(content);
  
  return lines.join('\n');
}

// Run the test
testIngestion();
