#!/usr/bin/env node

/**
 * Analyze Corpus Structure
 * 
 * This script analyzes the current corpus structure and categorizes tables
 * by schema and functional area to plan the reorganization.
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const corpusDir = path.resolve(__dirname, '../data/rag/corpus');

console.log('📊 Analyzing Corpus Structure...\n');

async function analyzeCorpus() {
  // Read all files
  const files = await fs.readdir(corpusDir);
  const markdownFiles = files.filter(f => f.endsWith('.md') && f !== 'README.md');
  
  console.log(`Total markdown files: ${markdownFiles.length}\n`);
  
  // Categorize by schema
  const schemaGroups = {};
  
  for (const file of markdownFiles) {
    const parts = file.replace('.md', '').split('__');
    const schema = parts[0];
    const tableName = parts[1] || parts[0];
    
    if (!schemaGroups[schema]) {
      schemaGroups[schema] = [];
    }
    schemaGroups[schema].push({ file, tableName });
  }
  
  // Print schema breakdown
  console.log('='.repeat(80));
  console.log('SCHEMA BREAKDOWN');
  console.log('='.repeat(80));
  
  const sortedSchemas = Object.entries(schemaGroups).sort((a, b) => b[1].length - a[1].length);
  
  for (const [schema, tables] of sortedSchemas) {
    console.log(`${schema}: ${tables.length} tables`);
  }
  
  // Analyze OPERA schema tables by functional area
  console.log('\n' + '='.repeat(80));
  console.log('OPERA SCHEMA - FUNCTIONAL CATEGORIZATION');
  console.log('='.repeat(80));
  
  const operaTables = schemaGroups['OPERA'] || [];
  
  const categories = {
    'Reservations & Bookings': [
      'RESERVATION', 'RESV_', 'ALLOTMENT', 'BOOKING', 'BLOCK_', 'WAITLIST'
    ],
    'Guest Profiles & Names': [
      'NAME', 'GUEST', 'PROFILE', 'CONTACT', 'ADDRESS', 'PHONE', 'EMAIL'
    ],
    'Financial & Folios': [
      'FINANCIAL', 'FOLIO', 'BILL', 'AR_', 'AR$', 'PAYMENT', 'INVOICE', 'CREDIT'
    ],
    'Room Management': [
      'ROOM', 'FLOOR', 'BUILDING', 'MAINTENANCE', 'HK_', 'HOUSEKEEPING'
    ],
    'Rates & Pricing': [
      'RATE', 'PRICE', 'YIELD', 'HURDLE', 'DISCOUNT', 'PACKAGE', 'PRODUCT'
    ],
    'Catering & Events': [
      'EVENT', 'CATERING', 'FB$', 'GEM$', 'SC$', 'MENU', 'BANQUET'
    ],
    'Membership & Loyalty': [
      'MEMBER', 'AWARD', 'POINTS', 'BENEFIT', 'ENROLLMENT', 'TIER'
    ],
    'Interfaces & Integration': [
      'IFC_', 'IFC$', 'INT_', 'GDS_', 'INTERFACE', 'EXTERNAL'
    ],
    'Statistics & Reports': [
      'STAT_', 'REVENUE$', 'FORECAST', 'BUDGET', 'SNAPSHOT'
    ],
    'Configuration & Setup': [
      'RESORT', 'APPLICATION', 'CONFIG', 'SETUP', 'PARAMETER', 'TEMPLATE'
    ],
    'Transactions': [
      'TRX', 'TRANSACTION', 'POSTING', 'CHARGE'
    ],
    'Tax & Compliance': [
      'TAX', 'FISCAL', '1099', 'COMPLIANCE', 'AUDIT'
    ],
    'Other': []
  };
  
  const categorized = {};
  const uncategorized = [];
  
  for (const { file, tableName } of operaTables) {
    let matched = false;
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (category === 'Other') continue;
      
      for (const keyword of keywords) {
        if (tableName.toUpperCase().includes(keyword.toUpperCase())) {
          if (!categorized[category]) categorized[category] = [];
          categorized[category].push({ file, tableName });
          matched = true;
          break;
        }
      }
      
      if (matched) break;
    }
    
    if (!matched) {
      uncategorized.push({ file, tableName });
    }
  }
  
  // Add uncategorized to "Other"
  if (uncategorized.length > 0) {
    categorized['Other'] = uncategorized;
  }
  
  // Print categorization
  for (const [category, tables] of Object.entries(categorized).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n${category}: ${tables.length} tables`);
    
    // Show first 10 tables as examples
    const examples = tables.slice(0, 10).map(t => t.tableName).join(', ');
    console.log(`  Examples: ${examples}${tables.length > 10 ? '...' : ''}`);
  }
  
  // Identify high-priority tables based on table priorities config
  console.log('\n' + '='.repeat(80));
  console.log('HIGH-PRIORITY TABLES (from table priorities)');
  console.log('='.repeat(80));
  
  const priorityKeywords = [
    'NAME', 'RESERVATION', 'FINANCIAL_TRANSACTIONS', 'FOLIO', 
    'ROOM', 'RATE', 'ALLOTMENT', 'RESORT', 'AR$_ACCOUNT',
    'GUEST', 'PAYMENT', 'INVOICE'
  ];
  
  const highPriorityTables = operaTables.filter(t => 
    priorityKeywords.some(kw => t.tableName.includes(kw))
  );
  
  console.log(`Found ${highPriorityTables.length} high-priority tables:`);
  highPriorityTables.forEach(t => console.log(`  - ${t.tableName}`));
  
  // Proposed structure
  console.log('\n' + '='.repeat(80));
  console.log('PROPOSED STRUCTURE');
  console.log('='.repeat(80));
  
  console.log(`
data/rag/corpus/
├── opera-docs/                         [8 files - User guide documentation]
│   ├── OPERA_DOC_*.md
│
├── opera-schema/                       [${operaTables.length} files - OPERA tables]
│   ├── core/                           [High-priority operational tables]
│   │   ├── profiles/                   [NAME, GUEST, CONTACT, etc.]
│   │   ├── reservations/               [RESERVATION, BOOKING, ALLOTMENT, etc.]
│   │   ├── financial/                  [FINANCIAL_TRANSACTIONS, FOLIO, AR, etc.]
│   │   └── rooms/                      [ROOM, FLOOR, HK tables, etc.]
│   │
│   ├── operations/                     [Mid-priority operational tables]
│   │   ├── rates/                      [RATE, PRICE, YIELD, etc.]
│   │   ├── catering/                   [EVENT, CATERING, FB$, GEM$, etc.]
│   │   ├── membership/                 [MEMBER, AWARD, POINTS, etc.]
│   │   └── transactions/               [TRX, POSTING, CHARGE, etc.]
│   │
│   ├── system/                         [System & configuration tables]
│   │   ├── configuration/              [RESORT, CONFIG, SETUP, etc.]
│   │   ├── interfaces/                 [IFC, INT, GDS, etc.]
│   │   ├── statistics/                 [STAT, FORECAST, SNAPSHOT, etc.]
│   │   └── compliance/                 [TAX, FISCAL, 1099, etc.]
│   │
│   └── other/                          [Other uncategorized tables]
│
├── operablob-schema/                   [${schemaGroups['OPERABLOB']?.length || 0} files]
├── oxi-schema/                         [${schemaGroups['OXI']?.length || 0} files]
├── appqossys-schema/                   [${schemaGroups['APPQOSSYS']?.length || 0} files]
└── other-schemas/                      [Remaining schemas]
  `);
  
  // Generate categorization summary for implementation
  console.log('\n' + '='.repeat(80));
  console.log('CATEGORIZATION SUMMARY FOR IMPLEMENTATION');
  console.log('='.repeat(80));
  
  const summary = {
    totalFiles: markdownFiles.length,
    schemas: Object.keys(schemaGroups).length,
    operaTables: operaTables.length,
    operaCategories: Object.keys(categorized).length,
    highPriorityTables: highPriorityTables.length
  };
  
  console.log(JSON.stringify(summary, null, 2));
  
  // Save detailed categorization to file
  const categorization = {
    schemas: sortedSchemas.map(([schema, tables]) => ({
      schema,
      count: tables.length,
      tables: tables.map(t => t.tableName)
    })),
    operaCategories: Object.entries(categorized).map(([category, tables]) => ({
      category,
      count: tables.length,
      tables: tables.map(t => t.tableName)
    }))
  };
  
  await fs.writeFile(
    path.join(__dirname, '../data/rag/corpus-analysis.json'),
    JSON.stringify(categorization, null, 2)
  );
  
  console.log('\n✅ Analysis complete. Results saved to data/rag/corpus-analysis.json');
}

analyzeCorpus().catch(console.error);

