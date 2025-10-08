-- Query Concierge MySQL Schema
-- Cache and learning tables for Oracle metadata and user interactions

CREATE TABLE IF NOT EXISTS tables_cache (
  id VARCHAR(255) PRIMARY KEY,           -- OWNER.TABLE_NAME
  owner VARCHAR(128) NOT NULL,
  table_name VARCHAR(128) NOT NULL,
  table_comment TEXT NULL,
  row_count BIGINT NULL,
  last_seen_at DATETIME NOT NULL,
  -- Enhanced fields for operational importance
  priority INTEGER NOT NULL DEFAULT 3,   -- 1=Critical, 2=High, 3=Normal, 4=Low, 5=Archive
  operational_importance BOOLEAN NOT NULL DEFAULT FALSE, -- Core operational tables
  business_context TEXT NULL,            -- Business purpose and usage
  usage_frequency INTEGER NOT NULL DEFAULT 0, -- How often referenced
  KEY(owner), KEY(table_name), KEY(priority), KEY(operational_importance)
);

CREATE TABLE IF NOT EXISTS columns_cache (
  id VARCHAR(400) PRIMARY KEY,           -- OWNER.TABLE.COLUMN
  table_id VARCHAR(255) NOT NULL,
  column_name VARCHAR(128) NOT NULL,
  data_type VARCHAR(128) NOT NULL,
  nullable TINYINT(1) NOT NULL,
  column_default TEXT NULL,
  column_comment TEXT NULL,
  -- Enhanced fields for better context
  column_importance INTEGER NOT NULL DEFAULT 3, -- 1=Critical, 2=High, 3=Normal, 4=Low
  business_purpose TEXT NULL,           -- What this column represents in business terms
  usage_context TEXT NULL,             -- Common usage patterns
  data_examples TEXT NULL,             -- Example values for better understanding
  KEY(table_id), KEY(column_name), KEY(data_type), KEY(column_importance)
);

CREATE TABLE IF NOT EXISTS relationships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  left_table_id VARCHAR(255) NOT NULL,
  right_table_id VARCHAR(255) NOT NULL,
  left_column VARCHAR(128) NOT NULL,
  right_column VARCHAR(128) NOT NULL,
  source ENUM('constraint','heuristic') NOT NULL,
  confidence FLOAT NOT NULL DEFAULT 0.7,
  KEY(left_table_id), KEY(right_table_id)
);

CREATE TABLE IF NOT EXISTS synonyms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  target_kind ENUM('table','column') NOT NULL,
  target_id VARCHAR(400) NOT NULL,
  alias VARCHAR(255) NOT NULL,
  weight FLOAT NOT NULL DEFAULT 1.0,
  UNIQUE KEY uniq_syn (target_kind, target_id, alias),
  KEY(alias)
);

CREATE TABLE IF NOT EXISTS query_templates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  template_name VARCHAR(100) NOT NULL,
  ast_json JSON NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ts DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  user_text TEXT NOT NULL,
  intent ENUM('find_table','find_columns','find_by_column','run_select','describe_rel','error') NOT NULL,
  ast_json JSON NULL,
  sql_preview TEXT NULL,
  oracle_ms INT NULL,
  row_count INT NULL
);

CREATE TABLE IF NOT EXISTS feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_log_id INT NOT NULL,
  target_id VARCHAR(400) NULL,
  verdict ENUM('up','down') NOT NULL,
  suggested_alias VARCHAR(255) NULL
);
