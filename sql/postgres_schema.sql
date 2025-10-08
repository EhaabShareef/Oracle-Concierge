-- Query Concierge PostgreSQL Schema
-- Cache and learning tables for Oracle metadata and user interactions

CREATE TABLE IF NOT EXISTS tables_cache (
  id VARCHAR(255) PRIMARY KEY,           -- OWNER.TABLE_NAME
  owner VARCHAR(128) NOT NULL,
  table_name VARCHAR(128) NOT NULL,
  table_comment TEXT NULL,
  row_count BIGINT NULL,
  last_seen_at TIMESTAMP NOT NULL,
  -- Enhanced fields for operational importance
  priority INTEGER NOT NULL DEFAULT 3,   -- 1=Critical, 2=High, 3=Normal, 4=Low, 5=Archive
  operational_importance BOOLEAN NOT NULL DEFAULT FALSE, -- Core operational tables
  business_context TEXT NULL,            -- Business purpose and usage
  usage_frequency INTEGER NOT NULL DEFAULT 0, -- How often referenced
  CONSTRAINT idx_tables_owner UNIQUE(owner),
  CONSTRAINT idx_tables_name UNIQUE(table_name)
);

CREATE INDEX IF NOT EXISTS idx_tables_cache_owner ON tables_cache(owner);
CREATE INDEX IF NOT EXISTS idx_tables_cache_table_name ON tables_cache(table_name);
CREATE INDEX IF NOT EXISTS idx_tables_cache_priority ON tables_cache(priority);
CREATE INDEX IF NOT EXISTS idx_tables_cache_operational ON tables_cache(operational_importance);

CREATE TABLE IF NOT EXISTS columns_cache (
  id VARCHAR(400) PRIMARY KEY,           -- OWNER.TABLE.COLUMN
  table_id VARCHAR(255) NOT NULL,
  column_name VARCHAR(128) NOT NULL,
  data_type VARCHAR(128) NOT NULL,
  nullable BOOLEAN NOT NULL,
  column_default TEXT NULL,
  column_comment TEXT NULL,
  -- Enhanced fields for better context
  column_importance INTEGER NOT NULL DEFAULT 3, -- 1=Critical, 2=High, 3=Normal, 4=Low
  business_purpose TEXT NULL,           -- What this column represents in business terms
  usage_context TEXT NULL,             -- Common usage patterns
  data_examples TEXT NULL,             -- Example values for better understanding
  CONSTRAINT idx_columns_table_id UNIQUE(table_id),
  CONSTRAINT idx_columns_column_name UNIQUE(column_name),
  CONSTRAINT idx_columns_data_type UNIQUE(data_type)
);

CREATE INDEX IF NOT EXISTS idx_columns_cache_table_id ON columns_cache(table_id);
CREATE INDEX IF NOT EXISTS idx_columns_cache_column_name ON columns_cache(column_name);
CREATE INDEX IF NOT EXISTS idx_columns_cache_data_type ON columns_cache(data_type);

CREATE TABLE IF NOT EXISTS relationships (
  id SERIAL PRIMARY KEY,
  left_table_id VARCHAR(255) NOT NULL,
  right_table_id VARCHAR(255) NOT NULL,
  left_column VARCHAR(128) NOT NULL,
  right_column VARCHAR(128) NOT NULL,
  source VARCHAR(20) NOT NULL CHECK (source IN ('constraint','heuristic')),
  confidence FLOAT NOT NULL DEFAULT 0.7,
  UNIQUE(left_table_id, right_table_id, left_column, right_column)
);

CREATE INDEX IF NOT EXISTS idx_relationships_left_table_id ON relationships(left_table_id);
CREATE INDEX IF NOT EXISTS idx_relationships_right_table_id ON relationships(right_table_id);

CREATE TABLE IF NOT EXISTS synonyms (
  id SERIAL PRIMARY KEY,
  target_kind VARCHAR(10) NOT NULL CHECK (target_kind IN ('table','column')),
  target_id VARCHAR(400) NOT NULL,
  alias VARCHAR(255) NOT NULL,
  weight FLOAT NOT NULL DEFAULT 1.0,
  CONSTRAINT uniq_syn UNIQUE (target_kind, target_id, alias)
);

CREATE INDEX IF NOT EXISTS idx_synonyms_alias ON synonyms(alias);

CREATE TABLE IF NOT EXISTS query_templates (
  id SERIAL PRIMARY KEY,
  template_name VARCHAR(100) NOT NULL,
  ast_json JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_logs (
  id SERIAL PRIMARY KEY,
  ts TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  user_text TEXT NOT NULL,
  intent VARCHAR(20) NOT NULL CHECK (intent IN ('find_table','find_columns','find_by_column','run_select','describe_rel','error')),
  ast_json JSONB NULL,
  sql_preview TEXT NULL,
  oracle_ms INTEGER NULL,
  row_count INTEGER NULL
);

CREATE TABLE IF NOT EXISTS feedback (
  id SERIAL PRIMARY KEY,
  chat_log_id INTEGER NOT NULL,
  target_id VARCHAR(400) NULL,
  verdict VARCHAR(10) NOT NULL CHECK (verdict IN ('up','down')),
  suggested_alias VARCHAR(255) NULL,
  FOREIGN KEY (chat_log_id) REFERENCES chat_logs(id)
);
