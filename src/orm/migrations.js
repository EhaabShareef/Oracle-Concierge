import { orm } from './index.js';
import { cfg } from '../config/index.js';

/**
 * Migration system for Query Concierge
 */

class MigrationManager {
  constructor() {
    this.dbType = cfg.database.type;
  }

  /**
   * Create database if it doesn't exist (PostgreSQL only)
   */
  async createDatabaseIfNotExists() {
    if (this.dbType !== 'postgres') {
      return; // MySQL doesn't need this step
    }

    const { Pool } = await import('pg');
    
    // Connect to postgres database to create our target database
    const adminPool = new Pool({
      host: cfg.postgres.host,
      port: cfg.postgres.port,
      user: cfg.postgres.user,
      password: cfg.postgres.password,
      database: 'postgres', // Connect to default postgres db
      ssl: cfg.postgres.ssl,
    });

    try {
      const client = await adminPool.connect();
      
      // Check if database exists
      const result = await client.query(
        'SELECT 1 FROM pg_database WHERE datname = $1',
        [cfg.postgres.database]
      );
      
      if (result.rows.length === 0) {
        console.log(`📦 Creating database: ${cfg.postgres.database}`);
        await client.query(`CREATE DATABASE ${cfg.postgres.database}`);
        console.log(`✅ Database '${cfg.postgres.database}' created successfully`);
      } else {
        console.log(`✅ Database '${cfg.postgres.database}' already exists`);
      }
      
      client.release();
    } catch (error) {
      console.error(`❌ Failed to create database: ${error.message}`);
      throw error;
    } finally {
      await adminPool.end();
    }
  }

  /**
   * Initialize migrations table
   */
  async init() {
    const migrationsTableSchema = {
      columns: [
        { name: 'id', type: this.dbType === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
        { name: 'name', type: 'VARCHAR(255)', nullable: false, unique: true },
        { name: 'batch', type: 'INTEGER', nullable: false },
        { name: 'executed_at', type: this.dbType === 'postgres' ? 'TIMESTAMP' : 'DATETIME', nullable: false, default: this.dbType === 'postgres' ? 'CURRENT_TIMESTAMP' : 'CURRENT_TIMESTAMP' }
      ]
    };

    await orm.createTable('migrations', migrationsTableSchema);
  }

  /**
   * Get all executed migrations
   */
  async getExecutedMigrations() {
    try {
      return await orm.find('migrations', {}, { orderBy: 'batch ASC, id ASC' });
    } catch (error) {
      // Table doesn't exist yet
      return [];
    }
  }

  /**
   * Record a migration as executed
   */
  async recordMigration(name, batch) {
    await orm.create('migrations', {
      name,
      batch,
      executed_at: new Date()
    });
  }

  /**
   * Get the next batch number
   */
  async getNextBatch() {
    const migrations = await this.getExecutedMigrations();
    if (migrations.length === 0) return 1;
    
    const maxBatch = Math.max(...migrations.map(m => m.batch));
    return maxBatch + 1;
  }

  /**
   * Run all pending migrations
   */
  async migrate() {
    // Step 1: Create database if it doesn't exist (PostgreSQL only)
    await this.createDatabaseIfNotExists();
    
    // Step 2: Initialize migrations table
    await this.init();
    
    const executedMigrations = await this.getExecutedMigrations();
    const executedNames = new Set(executedMigrations.map(m => m.name));
    
    const allMigrations = this.getAllMigrations();
    const pendingMigrations = allMigrations.filter(m => !executedNames.has(m.name));
    
    if (pendingMigrations.length === 0) {
      console.log('✅ No pending migrations');
      return;
    }

    const batch = await this.getNextBatch();
    console.log(`🚀 Running ${pendingMigrations.length} migrations in batch ${batch}`);

    for (const migration of pendingMigrations) {
      console.log(`  📝 Executing: ${migration.name}`);
      
      try {
        await orm.withTransaction(async (conn) => {
          await migration.up(conn);
          await this.recordMigration(migration.name, batch);
        });
        
        console.log(`  ✅ Completed: ${migration.name}`);
      } catch (error) {
        console.error(`  ❌ Failed: ${migration.name}`, error.message);
        throw error;
      }
    }
    
    console.log(`🎉 All migrations completed in batch ${batch}`);
  }

  /**
   * Rollback the last batch of migrations
   */
  async rollback() {
    const executedMigrations = await this.getExecutedMigrations();
    if (executedMigrations.length === 0) {
      console.log('✅ No migrations to rollback');
      return;
    }

    const maxBatch = Math.max(...executedMigrations.map(m => m.batch));
    const migrationsToRollback = executedMigrations.filter(m => m.batch === maxBatch);
    
    console.log(`🔄 Rolling back ${migrationsToRollback.length} migrations from batch ${maxBatch}`);

    for (const migrationRecord of migrationsToRollback.reverse()) {
      const migration = this.getMigrationByName(migrationRecord.name);
      if (!migration || !migration.down) {
        console.log(`  ⚠️  Skipping: ${migrationRecord.name} (no rollback defined)`);
        continue;
      }

      console.log(`  📝 Rolling back: ${migrationRecord.name}`);
      
      try {
        await orm.withTransaction(async (conn) => {
          await migration.down(conn);
          await orm.delete('migrations', { name: migrationRecord.name });
        });
        
        console.log(`  ✅ Rolled back: ${migrationRecord.name}`);
      } catch (error) {
        console.error(`  ❌ Failed to rollback: ${migrationRecord.name}`, error.message);
        throw error;
      }
    }
    
    console.log(`🎉 Rollback completed for batch ${maxBatch}`);
  }

  /**
   * Get migration by name
   */
  getMigrationByName(name) {
    const allMigrations = this.getAllMigrations();
    return allMigrations.find(m => m.name === name);
  }

  /**
   * Get all available migrations
   */
  getAllMigrations() {
    return [
      createTablesCacheMigration(),
      createColumnsCacheMigration(),
      createRelationshipsMigration(),
      createSynonymsMigration(),
      createQueryTemplatesMigration(),
      createChatLogsMigration(),
      createFeedbackMigration(),
      createIndexesMigration(),
      fixRelationshipsUniqueConstraintMigration()
    ];
  }

  /**
   * Show migration status
   */
  async status() {
    // Ensure database exists first
    await this.createDatabaseIfNotExists();
    await this.init();
    
    const executedMigrations = await this.getExecutedMigrations();
    const allMigrations = this.getAllMigrations();
    
    console.log('\n📊 Migration Status:');
    console.log('=' .repeat(50));
    
    for (const migration of allMigrations) {
      const executed = executedMigrations.find(m => m.name === migration.name);
      const status = executed ? '✅ EXECUTED' : '⏳ PENDING';
      const batch = executed ? `(batch ${executed.batch})` : '';
      
      console.log(`${status} ${migration.name} ${batch}`);
    }
    
    console.log('=' .repeat(50));
    console.log(`Total: ${allMigrations.length} | Executed: ${executedMigrations.length} | Pending: ${allMigrations.length - executedMigrations.length}`);
  }

  /**
   * Setup database (create if not exists)
   */
  async setup() {
    console.log('🚀 Setting up database...');
    await this.createDatabaseIfNotExists();
    console.log('✅ Database setup completed');
  }
}

// Migration definitions
function createTablesCacheMigration() {
  return {
    name: 'create_tables_cache',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: 'VARCHAR(255)', primaryKey: true },
          { name: 'owner', type: 'VARCHAR(128)', nullable: false },
          { name: 'table_name', type: 'VARCHAR(128)', nullable: false },
          { name: 'table_comment', type: 'TEXT', nullable: true },
          { name: 'row_count', type: 'BIGINT', nullable: true },
          { name: 'last_seen_at', type: cfg.database.type === 'postgres' ? 'TIMESTAMP' : 'DATETIME', nullable: false },
          // Enhanced fields for operational importance
          { name: 'priority', type: 'INTEGER', nullable: false, default: 3 },
          { name: 'operational_importance', type: cfg.database.type === 'postgres' ? 'BOOLEAN' : 'TINYINT(1)', nullable: false, default: false },
          { name: 'business_context', type: 'TEXT', nullable: true },
          { name: 'usage_frequency', type: 'INTEGER', nullable: false, default: 0 }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('tables_cache', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS tables_cache');
    }
  };
}

function createColumnsCacheMigration() {
  return {
    name: 'create_columns_cache',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: 'VARCHAR(400)', primaryKey: true },
          { name: 'table_id', type: 'VARCHAR(255)', nullable: false },
          { name: 'column_name', type: 'VARCHAR(128)', nullable: false },
          { name: 'data_type', type: 'VARCHAR(128)', nullable: false },
          { name: 'nullable', type: cfg.database.type === 'postgres' ? 'BOOLEAN' : 'TINYINT(1)', nullable: false },
          { name: 'column_default', type: 'TEXT', nullable: true },
          { name: 'column_comment', type: 'TEXT', nullable: true },
          // Enhanced fields for better context
          { name: 'column_importance', type: 'INTEGER', nullable: false, default: 3 },
          { name: 'business_purpose', type: 'TEXT', nullable: true },
          { name: 'usage_context', type: 'TEXT', nullable: true },
          { name: 'data_examples', type: 'TEXT', nullable: true }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('columns_cache', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS columns_cache');
    }
  };
}

function createRelationshipsMigration() {
  return {
    name: 'create_relationships',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: cfg.database.type === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
          { name: 'left_table_id', type: 'VARCHAR(255)', nullable: false },
          { name: 'right_table_id', type: 'VARCHAR(255)', nullable: false },
          { name: 'left_column', type: 'VARCHAR(128)', nullable: false },
          { name: 'right_column', type: 'VARCHAR(128)', nullable: false },
          { name: 'source', type: "VARCHAR(20)", nullable: false },
          { name: 'confidence', type: 'FLOAT', nullable: false, default: 0.7 }
        ],
        constraints: [
          { type: 'check', condition: "source IN ('constraint','heuristic')" },
          { type: 'unique', columns: ['left_table_id', 'right_table_id', 'left_column', 'right_column'] }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('relationships', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS relationships');
    }
  };
}

function createSynonymsMigration() {
  return {
    name: 'create_synonyms',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: cfg.database.type === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
          { name: 'target_kind', type: "VARCHAR(10)", nullable: false },
          { name: 'target_id', type: 'VARCHAR(400)', nullable: false },
          { name: 'alias', type: 'VARCHAR(255)', nullable: false },
          { name: 'weight', type: 'FLOAT', nullable: false, default: 1.0 }
        ],
        constraints: [
          { type: 'check', condition: "target_kind IN ('table','column')" },
          { type: 'unique', columns: ['target_kind', 'target_id', 'alias'] }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('synonyms', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS synonyms');
    }
  };
}

function createQueryTemplatesMigration() {
  return {
    name: 'create_query_templates',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: cfg.database.type === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
          { name: 'template_name', type: 'VARCHAR(100)', nullable: false },
          { name: 'ast_json', type: cfg.database.type === 'postgres' ? 'JSONB' : 'JSON', nullable: false }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('query_templates', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS query_templates');
    }
  };
}

function createChatLogsMigration() {
  return {
    name: 'create_chat_logs',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: cfg.database.type === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
          { name: 'ts', type: cfg.database.type === 'postgres' ? 'TIMESTAMP' : 'DATETIME', nullable: false, default: cfg.database.type === 'postgres' ? 'CURRENT_TIMESTAMP' : 'CURRENT_TIMESTAMP' },
          { name: 'user_text', type: 'TEXT', nullable: false },
          { name: 'intent', type: "VARCHAR(20)", nullable: false },
          { name: 'ast_json', type: cfg.database.type === 'postgres' ? 'JSONB' : 'JSON', nullable: true },
          { name: 'sql_preview', type: 'TEXT', nullable: true },
          { name: 'oracle_ms', type: 'INTEGER', nullable: true },
          { name: 'row_count', type: 'INTEGER', nullable: true }
        ],
        constraints: [
          { type: 'check', condition: "intent IN ('find_table','find_columns','find_by_column','run_select','describe_rel','error')" }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('chat_logs', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS chat_logs');
    }
  };
}

function createFeedbackMigration() {
  return {
    name: 'create_feedback',
    up: async (conn) => {
      const schema = {
        columns: [
          { name: 'id', type: cfg.database.type === 'postgres' ? 'SERIAL' : 'INTEGER', primaryKey: true, autoIncrement: true },
          { name: 'chat_log_id', type: 'INTEGER', nullable: false },
          { name: 'target_id', type: 'VARCHAR(400)', nullable: true },
          { name: 'verdict', type: "VARCHAR(10)", nullable: false },
          { name: 'suggested_alias', type: 'VARCHAR(255)', nullable: true }
        ],
        constraints: [
          { type: 'check', condition: "verdict IN ('up','down')" },
          { type: 'foreign_key', column: 'chat_log_id', references: 'chat_logs(id)' }
        ]
      };
      
      const sql = orm.buildCreateTableSQL('feedback', schema);
      await conn.query(sql);
    },
    down: async (conn) => {
      await conn.query('DROP TABLE IF EXISTS feedback');
    }
  };
}

function createIndexesMigration() {
  return {
    name: 'create_indexes',
    up: async (conn) => {
      // Tables cache indexes
      await conn.query('CREATE INDEX IF NOT EXISTS idx_tables_cache_owner ON tables_cache(owner)');
      await conn.query('CREATE INDEX IF NOT EXISTS idx_tables_cache_table_name ON tables_cache(table_name)');
      
      // Columns cache indexes
      await conn.query('CREATE INDEX IF NOT EXISTS idx_columns_cache_table_id ON columns_cache(table_id)');
      await conn.query('CREATE INDEX IF NOT EXISTS idx_columns_cache_column_name ON columns_cache(column_name)');
      await conn.query('CREATE INDEX IF NOT EXISTS idx_columns_cache_data_type ON columns_cache(data_type)');
      
      // Relationships indexes
      await conn.query('CREATE INDEX IF NOT EXISTS idx_relationships_left_table_id ON relationships(left_table_id)');
      await conn.query('CREATE INDEX IF NOT EXISTS idx_relationships_right_table_id ON relationships(right_table_id)');
      
      // Synonyms indexes
      await conn.query('CREATE INDEX IF NOT EXISTS idx_synonyms_alias ON synonyms(alias)');
    },
    down: async (conn) => {
      await conn.query('DROP INDEX IF EXISTS idx_tables_cache_owner');
      await conn.query('DROP INDEX IF EXISTS idx_tables_cache_table_name');
      await conn.query('DROP INDEX IF EXISTS idx_columns_cache_table_id');
      await conn.query('DROP INDEX IF EXISTS idx_columns_cache_column_name');
      await conn.query('DROP INDEX IF EXISTS idx_columns_cache_data_type');
      await conn.query('DROP INDEX IF EXISTS idx_relationships_left_table_id');
      await conn.query('DROP INDEX IF EXISTS idx_relationships_right_table_id');
      await conn.query('DROP INDEX IF EXISTS idx_synonyms_alias');
    }
  };
}

function fixRelationshipsUniqueConstraintMigration() {
  return {
    name: 'fix_relationships_unique_constraint',
    up: async (conn) => {
      if (cfg.database.type === 'postgres') {
        // Drop the incorrect unique constraints
        try {
          await conn.query('ALTER TABLE relationships DROP CONSTRAINT IF EXISTS idx_relationships_left_table');
          await conn.query('ALTER TABLE relationships DROP CONSTRAINT IF EXISTS idx_relationships_right_table');
        } catch (error) {
          // Ignore errors if constraints don't exist
          console.log('Note: Some constraints may not have existed');
        }
        
        // Add the correct unique constraint
        await conn.query('ALTER TABLE relationships ADD CONSTRAINT relationships_unique_relationship UNIQUE (left_table_id, right_table_id, left_column, right_column)');
      }
    },
    down: async (conn) => {
      if (cfg.database.type === 'postgres') {
        await conn.query('ALTER TABLE relationships DROP CONSTRAINT IF EXISTS relationships_unique_relationship');
      }
    }
  };
}

export const migrationManager = new MigrationManager();
export default migrationManager;
