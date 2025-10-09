#!/usr/bin/env node

/**
 * Migrate Corpus Structure
 * 
 * This script backs up and migrates the existing flat corpus structure
 * to the new hierarchical structure optimized for RAG.
 * 
 * Usage:
 *   node scripts/migrate-corpus-structure.js [--backup-only] [--dry-run]
 * 
 * Options:
 *   --backup-only: Only create backup, don't migrate
 *   --dry-run: Show what would be done without actually doing it
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const corpusDir = path.resolve(__dirname, '../data/rag/corpus');
const backupDir = path.resolve(__dirname, '../data/rag/corpus-backup-' + Date.now());

const args = process.argv.slice(2);
const backupOnly = args.includes('--backup-only');
const dryRun = args.includes('--dry-run');

console.log('📦 Corpus Migration Script');
console.log('='.repeat(80));
console.log(`Corpus Directory: ${corpusDir}`);
console.log(`Backup Directory: ${backupDir}`);
console.log(`Backup Only: ${backupOnly}`);
console.log(`Dry Run: ${dryRun}`);
console.log('='.repeat(80));
console.log('');

/**
 * Table categorization configuration (same as buildCorpusStructured.js)
 */
const TABLE_CATEGORIES = {
  'profiles': {
    keywords: ['NAME', 'GUEST', 'CONTACT', 'ADDRESS', 'PHONE', 'EMAIL', 'PROFILE'],
    priority: 'core',
    folder: 'opera-schema/core/profiles'
  },
  'reservations': {
    keywords: ['RESERVATION', 'RESV_', 'ALLOTMENT', 'BOOKING', 'BLOCK_', 'WAITLIST'],
    priority: 'core',
    folder: 'opera-schema/core/reservations'
  },
  'financial': {
    keywords: ['FINANCIAL', 'FOLIO', 'BILL', 'AR_', 'AR$', 'PAYMENT', 'INVOICE', 'CREDIT'],
    priority: 'core',
    folder: 'opera-schema/core/financial'
  },
  'rooms': {
    keywords: ['ROOM', 'FLOOR', 'BUILDING', 'MAINTENANCE', 'HK_', 'HOUSEKEEPING'],
    priority: 'core',
    folder: 'opera-schema/core/rooms'
  },
  'rates': {
    keywords: ['RATE', 'PRICE', 'YIELD', 'HURDLE', 'DISCOUNT', 'PACKAGE', 'PRODUCT'],
    priority: 'operations',
    folder: 'opera-schema/operations/rates'
  },
  'catering': {
    keywords: ['EVENT', 'CATERING', 'FB$', 'GEM$', 'SC$', 'MENU', 'BANQUET'],
    priority: 'operations',
    folder: 'opera-schema/operations/catering'
  },
  'membership': {
    keywords: ['MEMBER', 'AWARD', 'POINTS', 'BENEFIT', 'ENROLLMENT', 'TIER'],
    priority: 'operations',
    folder: 'opera-schema/operations/membership'
  },
  'transactions': {
    keywords: ['TRX', 'TRANSACTION', 'POSTING', 'CHARGE'],
    priority: 'operations',
    folder: 'opera-schema/operations/transactions'
  },
  'configuration': {
    keywords: ['RESORT', 'APPLICATION', 'CONFIG', 'SETUP', 'PARAMETER', 'TEMPLATE'],
    priority: 'system',
    folder: 'opera-schema/system/configuration'
  },
  'interfaces': {
    keywords: ['IFC_', 'IFC$', 'INT_', 'GDS_', 'INTERFACE', 'EXTERNAL'],
    priority: 'system',
    folder: 'opera-schema/system/interfaces'
  },
  'statistics': {
    keywords: ['STAT_', 'REVENUE$', 'FORECAST', 'BUDGET', 'SNAPSHOT'],
    priority: 'system',
    folder: 'opera-schema/system/statistics'
  },
  'compliance': {
    keywords: ['TAX', 'FISCAL', '1099', 'COMPLIANCE', 'AUDIT'],
    priority: 'system',
    folder: 'opera-schema/system/compliance'
  },
  'other': {
    keywords: [],
    priority: 'other',
    folder: 'opera-schema/other'
  }
};

/**
 * Categorize a table by its functional area
 */
function categorizeTable(tableName) {
  const upperName = tableName.toUpperCase();
  
  for (const [category, config] of Object.entries(TABLE_CATEGORIES)) {
    if (category === 'other') continue;
    
    for (const keyword of config.keywords) {
      if (upperName.includes(keyword.toUpperCase())) {
        return {
          category,
          ...config
        };
      }
    }
  }
  
  return {
    category: 'other',
    ...TABLE_CATEGORIES.other
  };
}

/**
 * Get destination folder for a file
 */
function getDestinationFolder(filename) {
  // Handle OPERA_DOC files
  if (filename.startsWith('OPERA_DOC_')) {
    return 'opera-docs';
  }
  
  // Parse schema and table name from filename
  const parts = filename.replace('.md', '').split('__');
  const schema = parts[0];
  const tableName = parts[1] || parts[0];
  
  // Special handling for OPERA schema
  if (schema === 'OPERA') {
    const categorization = categorizeTable(tableName);
    return categorization.folder;
  }
  
  // Special handling for OPERABLOB
  if (schema === 'OPERABLOB') {
    return 'operablob-schema';
  }
  
  // Special handling for OXI
  if (schema === 'OXI') {
    return 'oxi-schema';
  }
  
  // Special handling for APPQOSSYS
  if (schema === 'APPQOSSYS') {
    return 'appqossys-schema';
  }
  
  // Everything else goes to other-schemas
  return `other-schemas/${schema.toLowerCase()}`;
}

/**
 * Step 1: Create backup of existing corpus
 */
async function createBackup() {
  console.log('📋 Step 1: Creating backup...');
  
  try {
    await fs.access(corpusDir);
  } catch {
    console.log('❌ Corpus directory does not exist, nothing to backup');
    return false;
  }
  
  if (!dryRun) {
    // Create backup directory
    await fs.mkdir(backupDir, { recursive: true });
    
    // Copy all files
    const files = await fs.readdir(corpusDir);
    let backedUpCount = 0;
    
    for (const file of files) {
      const sourcePath = path.join(corpusDir, file);
      const destPath = path.join(backupDir, file);
      
      const stats = await fs.stat(sourcePath);
      if (stats.isFile()) {
        await fs.copyFile(sourcePath, destPath);
        backedUpCount++;
      } else if (stats.isDirectory() && file === 'opera-docs') {
        // Preserve opera-docs directory
        await fs.mkdir(destPath, { recursive: true });
        const docFiles = await fs.readdir(sourcePath);
        for (const docFile of docFiles) {
          await fs.copyFile(
            path.join(sourcePath, docFile),
            path.join(destPath, docFile)
          );
        }
        backedUpCount += docFiles.length;
      }
    }
    
    console.log(`✅ Backed up ${backedUpCount} files to ${backupDir}`);
  } else {
    console.log(`[DRY RUN] Would backup corpus to ${backupDir}`);
  }
  
  return true;
}

/**
 * Step 2: Analyze current structure
 */
async function analyzeStructure() {
  console.log('\n📊 Step 2: Analyzing current structure...');
  
  const files = await fs.readdir(corpusDir);
  const markdownFiles = files.filter(f => f.endsWith('.md') && f !== 'README.md');
  
  console.log(`Found ${markdownFiles.length} markdown files to migrate`);
  
  // Categorize files
  const distribution = {};
  
  for (const file of markdownFiles) {
    const folder = getDestinationFolder(file);
    if (!distribution[folder]) {
      distribution[folder] = 0;
    }
    distribution[folder]++;
  }
  
  console.log('\n📦 Distribution after migration:');
  for (const [folder, count] of Object.entries(distribution).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${folder}: ${count} files`);
  }
  
  return markdownFiles;
}

/**
 * Step 3: Create new directory structure
 */
async function createDirectoryStructure() {
  console.log('\n📁 Step 3: Creating new directory structure...');
  
  const dirs = [
    'opera-docs',
    'opera-schema/core/profiles',
    'opera-schema/core/reservations',
    'opera-schema/core/financial',
    'opera-schema/core/rooms',
    'opera-schema/operations/rates',
    'opera-schema/operations/catering',
    'opera-schema/operations/membership',
    'opera-schema/operations/transactions',
    'opera-schema/system/configuration',
    'opera-schema/system/interfaces',
    'opera-schema/system/statistics',
    'opera-schema/system/compliance',
    'opera-schema/other',
    'operablob-schema',
    'oxi-schema',
    'appqossys-schema',
    'other-schemas'
  ];
  
  for (const dir of dirs) {
    const fullPath = path.join(corpusDir, dir);
    if (!dryRun) {
      await fs.mkdir(fullPath, { recursive: true });
    } else {
      console.log(`[DRY RUN] Would create: ${dir}`);
    }
  }
  
  console.log(`✅ Created ${dirs.length} directories`);
}

/**
 * Step 4: Migrate files to new structure
 */
async function migrateFiles(files) {
  console.log('\n🚚 Step 4: Migrating files...');
  
  let migratedCount = 0;
  let skippedCount = 0;
  
  for (const file of files) {
    try {
      const sourcePath = path.join(corpusDir, file);
      const destinationFolder = getDestinationFolder(file);
      const destinationPath = path.join(corpusDir, destinationFolder, file);
      
      // Check if source file still exists (not already moved)
      try {
        await fs.access(sourcePath);
      } catch {
        skippedCount++;
        continue;
      }
      
      if (!dryRun) {
        await fs.rename(sourcePath, destinationPath);
        migratedCount++;
        
        if (migratedCount % 100 === 0) {
          console.log(`  Migrated ${migratedCount}/${files.length} files...`);
        }
      } else {
        if (migratedCount < 10) { // Show first 10 in dry run
          console.log(`[DRY RUN] ${file} -> ${destinationFolder}/`);
        }
        migratedCount++;
      }
    } catch (error) {
      console.error(`  Error migrating ${file}:`, error.message);
      skippedCount++;
    }
  }
  
  console.log(`✅ Migrated ${migratedCount} files`);
  if (skippedCount > 0) {
    console.log(`⚠️  Skipped ${skippedCount} files`);
  }
}

/**
 * Step 5: Generate new README with structure overview
 */
async function generateReadme() {
  console.log('\n📄 Step 5: Generating README...');
  
  const readme = `# RAG Corpus - Hierarchical Structure

Generated on: ${new Date().toISOString()}

## Structure Overview

This corpus is organized hierarchically for optimal RAG performance:

\`\`\`
corpus/
├── opera-docs/          # User guide documentation (highest priority)
├── opera-schema/        # OPERA hotel management system tables
│   ├── core/            # Critical operational tables (priority boost: 0.8)
│   │   ├── profiles/    # Guest and company profiles, names, contacts
│   │   ├── reservations/# Bookings, allotments, blocks
│   │   ├── financial/   # Folios, transactions, AR, payments
│   │   └── rooms/       # Room inventory, housekeeping, maintenance
│   ├── operations/      # Mid-priority operational tables (priority boost: 0.5)
│   │   ├── rates/       # Rate codes, pricing, yield management
│   │   ├── catering/    # Events, banquets, menus
│   │   ├── membership/  # Loyalty programs, awards, points
│   │   └── transactions/# Transaction codes, postings, charges
│   ├── system/          # System tables (priority boost: 0.3)
│   │   ├── configuration/# Resort config, parameters, templates
│   │   ├── interfaces/  # External integrations (GDS, PMS, etc.)
│   │   ├── statistics/  # Stats, forecasts, snapshots
│   │   └── compliance/  # Tax, fiscal, audit tables
│   └── other/           # Uncategorized tables
├── operablob-schema/    # Binary storage tables
├── oxi-schema/          # OXI interface tables
├── appqossys-schema/    # System monitoring tables
└── other-schemas/       # Other database schemas
\`\`\`

## Priority Boosting

The RAG system applies priority boosts based on folder structure:
- **opera-docs**: 1.0 (highest)
- **core tables**: 0.8
- **operations tables**: 0.5
- **system tables**: 0.3
- **other**: 0.0-0.1

This ensures that business-relevant documentation and critical operational tables
are prioritized in search results.

## Migration

This structure was generated by: ${dryRun ? '[DRY RUN]' : 'migrate-corpus-structure.js'}
Backup location: ${backupDir}
`;
  
  if (!dryRun) {
    await fs.writeFile(path.join(corpusDir, 'README.md'), readme, 'utf8');
    console.log('✅ Generated README.md');
  } else {
    console.log('[DRY RUN] Would generate README.md');
  }
}

/**
 * Main migration process
 */
async function migrate() {
  try {
    // Step 1: Create backup
    const hasCorpus = await createBackup();
    
    if (!hasCorpus) {
      console.log('\n❌ No corpus to migrate. Run corpus generation first.');
      return;
    }
    
    if (backupOnly) {
      console.log('\n✅ Backup complete (backup-only mode)');
      return;
    }
    
    // Step 2: Analyze structure
    const files = await analyzeStructure();
    
    // Step 3: Create new structure
    await createDirectoryStructure();
    
    // Step 4: Migrate files
    await migrateFiles(files);
    
    // Step 5: Generate README
    await generateReadme();
    
    console.log('\n' + '='.repeat(80));
    console.log('✅ Migration Complete!');
    console.log('='.repeat(80));
    console.log(`Backup: ${backupDir}`);
    console.log(`Corpus: ${corpusDir}`);
    console.log('\nNext steps:');
    console.log('1. Verify the new structure looks correct');
    console.log('2. Update your code to use the new retrieval system (retrievalStructured.js)');
    console.log('3. Test RAG functionality with the new structure');
    console.log('4. If everything works, you can delete the backup folder');
    
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    console.error('Your original corpus is backed up at:', backupDir);
    process.exit(1);
  }
}

// Run migration
migrate();

