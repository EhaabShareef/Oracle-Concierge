-- Chat Sessions Schema
-- Extends existing chat_logs with conversation threading

-- Chat Sessions table (conversation threads)
CREATE TABLE IF NOT EXISTS chat_sessions (
  id VARCHAR(255) PRIMARY KEY,           -- session_TIMESTAMP_RANDOM
  title VARCHAR(255) NOT NULL,           -- Auto-generated title
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  message_count INTEGER NOT NULL DEFAULT 0,
  last_message TEXT NULL,                -- Last user message
  context_summary JSONB NULL,            -- Mentioned entities, focus
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_created_at ON chat_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_updated_at ON chat_sessions(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_is_active ON chat_sessions(is_active);

-- Add session_id to existing chat_logs table
ALTER TABLE chat_logs ADD COLUMN IF NOT EXISTS session_id VARCHAR(255) NULL;
ALTER TABLE chat_logs ADD COLUMN IF NOT EXISTS message_role VARCHAR(10) NULL CHECK (message_role IN ('user', 'assistant'));
ALTER TABLE chat_logs ADD COLUMN IF NOT EXISTS message_content TEXT NULL;
ALTER TABLE chat_logs ADD COLUMN IF NOT EXISTS tool_calls JSONB NULL;
ALTER TABLE chat_logs ADD COLUMN IF NOT EXISTS quality_score FLOAT NULL;

CREATE INDEX IF NOT EXISTS idx_chat_logs_session_id ON chat_logs(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_logs_ts ON chat_logs(ts DESC);

-- Foreign key relationship
ALTER TABLE chat_logs ADD CONSTRAINT fk_chat_logs_session 
  FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE;
