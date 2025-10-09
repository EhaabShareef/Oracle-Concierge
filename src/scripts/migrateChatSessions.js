import { orm } from '../orm/index.js';
import { logger } from '../server/app.js';
import { cfg } from '../config/index.js';

/**
 * Migration: Add Chat Sessions Support
 * 
 * This migration adds conversation threading to the existing chat_logs system
 * WITHOUT deleting any existing data
 */

export async function up() {
  logger.info('🚀 Running migration: Add Chat Sessions Support');
  
  try {
    const dbType = cfg.database.type;
    const TIMESTAMP_TYPE = dbType === 'postgres' ? 'TIMESTAMP' : 'DATETIME';
    const JSONB_TYPE = dbType === 'postgres' ? 'JSONB' : 'JSON';
    const BOOLEAN_TYPE = dbType === 'postgres' ? 'BOOLEAN' : 'TINYINT(1)';

    // Step 1: Create chat_sessions table
    logger.info('📝 Creating chat_sessions table...');
    
    if (dbType === 'postgres') {
      await orm.query(`
        CREATE TABLE IF NOT EXISTS chat_sessions (
          id VARCHAR(255) PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          message_count INTEGER NOT NULL DEFAULT 0,
          last_message TEXT NULL,
          context_summary JSONB NULL,
          is_active BOOLEAN NOT NULL DEFAULT TRUE
        )
      `);
    } else {
      await orm.query(`
        CREATE TABLE IF NOT EXISTS chat_sessions (
          id VARCHAR(255) PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          message_count INTEGER NOT NULL DEFAULT 0,
          last_message TEXT NULL,
          context_summary JSON NULL,
          is_active TINYINT(1) NOT NULL DEFAULT 1
        )
      `);
    }

    logger.info('✅ chat_sessions table created');

    // Step 2: Add indexes to chat_sessions
    logger.info('📝 Creating indexes on chat_sessions...');
    
    await orm.query('CREATE INDEX IF NOT EXISTS idx_chat_sessions_created_at ON chat_sessions(created_at DESC)');
    await orm.query('CREATE INDEX IF NOT EXISTS idx_chat_sessions_updated_at ON chat_sessions(updated_at DESC)');
    await orm.query('CREATE INDEX IF NOT EXISTS idx_chat_sessions_is_active ON chat_sessions(is_active)');
    
    logger.info('✅ Indexes created');

    // Step 3: Add new columns to chat_logs (if they don't exist)
    logger.info('📝 Adding new columns to chat_logs...');
    
    try {
      // Check if columns exist first
      const [columns] = await orm.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'chat_logs'
      `);
      
      const existingColumns = columns.map(c => c.column_name || c.COLUMN_NAME);
      
      if (!existingColumns.includes('session_id')) {
        await orm.query('ALTER TABLE chat_logs ADD COLUMN session_id VARCHAR(255) NULL');
        logger.info('✅ Added session_id column');
      } else {
        logger.info('ℹ️ session_id column already exists');
      }

      if (!existingColumns.includes('message_role')) {
        if (dbType === 'postgres') {
          await orm.query(`ALTER TABLE chat_logs ADD COLUMN message_role VARCHAR(10) NULL CHECK (message_role IN ('user', 'assistant'))`);
        } else {
          await orm.query(`ALTER TABLE chat_logs ADD COLUMN message_role VARCHAR(10) NULL`);
        }
        logger.info('✅ Added message_role column');
      } else {
        logger.info('ℹ️ message_role column already exists');
      }

      if (!existingColumns.includes('message_content')) {
        await orm.query('ALTER TABLE chat_logs ADD COLUMN message_content TEXT NULL');
        logger.info('✅ Added message_content column');
      } else {
        logger.info('ℹ️ message_content column already exists');
      }

      if (!existingColumns.includes('tool_calls')) {
        await orm.query(`ALTER TABLE chat_logs ADD COLUMN tool_calls ${JSONB_TYPE} NULL`);
        logger.info('✅ Added tool_calls column');
      } else {
        logger.info('ℹ️ tool_calls column already exists');
      }

      if (!existingColumns.includes('quality_score')) {
        await orm.query('ALTER TABLE chat_logs ADD COLUMN quality_score FLOAT NULL');
        logger.info('✅ Added quality_score column');
      } else {
        logger.info('ℹ️ quality_score column already exists');
      }

    } catch (error) {
      logger.warn('Some columns may already exist:', error.message);
    }

    // Step 4: Add indexes to chat_logs
    logger.info('📝 Creating indexes on chat_logs...');
    
    await orm.query('CREATE INDEX IF NOT EXISTS idx_chat_logs_session_id ON chat_logs(session_id)');
    await orm.query('CREATE INDEX IF NOT EXISTS idx_chat_logs_ts ON chat_logs(ts DESC)');
    
    logger.info('✅ Indexes created');

    // Step 5: Add foreign key (if supported)
    if (dbType === 'postgres') {
      try {
        await orm.query(`
          ALTER TABLE chat_logs 
          ADD CONSTRAINT fk_chat_logs_session 
          FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
        `);
        logger.info('✅ Foreign key constraint added');
      } catch (error) {
        logger.warn('Foreign key may already exist:', error.message);
      }
    }

    logger.info('🎉 Migration complete: Chat Sessions Support added');
    logger.info('📊 Existing chat_logs data preserved');

  } catch (error) {
    logger.error('❌ Migration failed:', error);
    throw error;
  }
}

export async function down() {
  logger.info('🔄 Rolling back migration: Chat Sessions Support');
  
  try {
    // Remove foreign key
    if (cfg.database.type === 'postgres') {
      await orm.query('ALTER TABLE chat_logs DROP CONSTRAINT IF EXISTS fk_chat_logs_session');
    }

    // Remove indexes
    await orm.query('DROP INDEX IF EXISTS idx_chat_logs_session_id');
    await orm.query('DROP INDEX IF EXISTS idx_chat_sessions_created_at');
    await orm.query('DROP INDEX IF EXISTS idx_chat_sessions_updated_at');
    await orm.query('DROP INDEX IF EXISTS idx_chat_sessions_is_active');

    // Remove columns from chat_logs
    await orm.query('ALTER TABLE chat_logs DROP COLUMN IF EXISTS session_id');
    await orm.query('ALTER TABLE chat_logs DROP COLUMN IF EXISTS message_role');
    await orm.query('ALTER TABLE chat_logs DROP COLUMN IF EXISTS message_content');
    await orm.query('ALTER TABLE chat_logs DROP COLUMN IF EXISTS tool_calls');
    await orm.query('ALTER TABLE chat_logs DROP COLUMN IF EXISTS quality_score');

    // Drop chat_sessions table
    await orm.query('DROP TABLE IF EXISTS chat_sessions');

    logger.info('✅ Rollback complete');

  } catch (error) {
    logger.error('❌ Rollback failed:', error);
    throw error;
  }
}

// CLI execution
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  up()
    .then(() => {
      console.log('✅ Migration completed successfully');
      process.exit(0);
    })
    .catch(err => {
      console.error('❌ Migration failed:', err);
      process.exit(1);
    });
}

export default { up, down };
