#!/usr/bin/env node

/**
 * Schema Enhancement Migration Script
 * 
 * This script migrates the existing cache schema to include the new
 * priority and business context fields for enhanced RAG functionality.
 */

import { orm } from '../orm/index.js';
import { logger } from '../server/app.js';

async function enhanceSchema() {
  console.log('🔧 Starting schema enhancement migration...');
  
  try {
    await orm.withTransaction(async (conn) => {
      console.log('📊 Adding priority and business context fields to tables_cache...');
      
      // Add new columns to tables_cache
      const tableColumns = [
        'ADD COLUMN IF NOT EXISTS priority INTEGER NOT NULL DEFAULT 3',
        'ADD COLUMN IF NOT EXISTS operational_importance BOOLEAN NOT NULL DEFAULT FALSE',
        'ADD COLUMN IF NOT EXISTS business_context TEXT NULL',
        'ADD COLUMN IF NOT EXISTS usage_frequency INTEGER NOT NULL DEFAULT 0'
      ];
      
      for (const column of tableColumns) {
        try {
          await conn.query(`ALTER TABLE tables_cache ${column}`);
          console.log(`   ✅ Added: ${column.split(' ')[3]}`);
        } catch (error) {
          if (error.message.includes('already exists') || error.message.includes('duplicate')) {
            console.log(`   ⚠️  Column already exists: ${column.split(' ')[3]}`);
          } else {
            throw error;
          }
        }
      }
      
      console.log('📋 Adding importance and business context fields to columns_cache...');
      
      // Add new columns to columns_cache
      const columnColumns = [
        'ADD COLUMN IF NOT EXISTS column_importance INTEGER NOT NULL DEFAULT 3',
        'ADD COLUMN IF NOT EXISTS business_purpose TEXT NULL',
        'ADD COLUMN IF NOT EXISTS usage_context TEXT NULL',
        'ADD COLUMN IF NOT EXISTS data_examples TEXT NULL'
      ];
      
      for (const column of columnColumns) {
        try {
          await conn.query(`ALTER TABLE columns_cache ${column}`);
          console.log(`   ✅ Added: ${column.split(' ')[3]}`);
        } catch (error) {
          if (error.message.includes('already exists') || error.message.includes('duplicate')) {
            console.log(`   ⚠️  Column already exists: ${column.split(' ')[3]}`);
          } else {
            throw error;
          }
        }
      }
      
      console.log('🔍 Creating indexes for enhanced fields...');
      
      // Add indexes for performance
      const indexes = [
        'CREATE INDEX IF NOT EXISTS idx_tables_cache_priority ON tables_cache(priority)',
        'CREATE INDEX IF NOT EXISTS idx_tables_cache_operational ON tables_cache(operational_importance)',
        'CREATE INDEX IF NOT EXISTS idx_columns_cache_importance ON columns_cache(column_importance)'
      ];
      
      for (const index of indexes) {
        try {
          await conn.query(index);
          console.log(`   ✅ Created index: ${index.split(' ')[5]}`);
        } catch (error) {
          if (error.message.includes('already exists')) {
            console.log(`   ⚠️  Index already exists: ${index.split(' ')[5]}`);
          } else {
            throw error;
          }
        }
      }
    });
    
    console.log('');
    console.log('✅ Schema enhancement completed successfully!');
    console.log('');
    console.log('🎯 Enhanced features now available:');
    console.log('   - Table priority levels (Critical, High, Normal, Low, Archive)');
    console.log('   - Operational importance flags');
    console.log('   - Business context descriptions');
    console.log('   - Column importance and business purposes');
    console.log('   - Usage frequency tracking');
    console.log('   - Enhanced RAG retrieval with priority boosting');
    console.log('');
    console.log('📋 Next steps:');
    console.log('   1. Run: npm run reload-cache (to populate new fields)');
    console.log('   2. Run: node src/training/buildCorpus.js (to regenerate corpus)');
    console.log('   3. Test enhanced LLM responses with operational context');
    
  } catch (error) {
    console.error('❌ Schema enhancement failed:', error);
    process.exit(1);
  }
}

// Run the migration
if (import.meta.url === `file://${process.argv[1]}`) {
  enhanceSchema().catch(err => {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  });
}

export { enhanceSchema };
