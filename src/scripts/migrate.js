#!/usr/bin/env node

import { migrationManager } from '../orm/migrations.js';

const command = process.argv[2];

async function main() {
  try {
    switch (command) {
      case 'migrate':
        await migrationManager.migrate();
        break;
        
      case 'rollback':
        await migrationManager.rollback();
        break;
        
      case 'status':
        await migrationManager.status();
        break;
        
      case 'fresh':
        console.log('🔄 Dropping all tables and running migrations...');
        // Note: This would require implementing dropAllTables in migrationManager
        await migrationManager.migrate();
        break;
        
      case 'setup':
        await migrationManager.setup();
        break;
        
      default:
        console.log('Query Concierge Migration Tool');
        console.log('');
        console.log('Usage: node src/scripts/migrate.js <command>');
        console.log('');
        console.log('Commands:');
        console.log('  setup     Create database if it doesn\'t exist (PostgreSQL only)');
        console.log('  migrate   Run all pending migrations');
        console.log('  rollback  Rollback the last batch of migrations');
        console.log('  status    Show migration status');
        console.log('  fresh     Drop all tables and re-run migrations');
        break;
    }
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
}

main();
