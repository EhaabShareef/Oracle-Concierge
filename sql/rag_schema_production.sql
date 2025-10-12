-- Production RAG Vector Store Schema for OPERA Documentation
-- This schema supports semantic search for OPERA hotel management system

-- Enable pgvector extension (requires pgvector to be installed)
CREATE EXTENSION IF NOT EXISTS vector;

-- Create RAG schema
CREATE SCHEMA IF NOT EXISTS rag;

-- Documents table for storing OPERA documentation with embeddings
CREATE TABLE IF NOT EXISTS rag.documents (
    id SERIAL PRIMARY KEY,
    doc_id VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    body TEXT NOT NULL,
    embedding VECTOR(768), -- Dimension for nomic-embed-text embeddings
    source VARCHAR(100) DEFAULT 'opera-docs',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    file_size INTEGER,
    file_path TEXT,
    topic VARCHAR(100),
    category VARCHAR(100),
    priority REAL DEFAULT 1.0
);

-- Index for similarity search (using pgvector's HNSW algorithm for fast search)
-- 768 dimensions from nomic-embed-text works perfectly with HNSW
CREATE INDEX IF NOT EXISTS documents_embedding_idx ON rag.documents 
USING hnsw (embedding vector_cosine_ops) 
WITH (m = 16, ef_construction = 64);

-- Index for metadata searches
CREATE INDEX IF NOT EXISTS documents_metadata_idx ON rag.documents USING GIN (metadata);

-- Index for source filtering
CREATE INDEX IF NOT EXISTS documents_source_idx ON rag.documents (source);

-- Index for topic filtering
CREATE INDEX IF NOT EXISTS documents_topic_idx ON rag.documents (topic);

-- Index for category filtering
CREATE INDEX IF NOT EXISTS documents_category_idx ON rag.documents (category);

-- Index for priority-based search
CREATE INDEX IF NOT EXISTS documents_priority_idx ON rag.documents (priority DESC);

-- Index for title searches
CREATE INDEX IF NOT EXISTS documents_title_idx ON rag.documents USING GIN (to_tsvector('english', title));

-- Index for full-text search on body
CREATE INDEX IF NOT EXISTS documents_body_idx ON rag.documents USING GIN (to_tsvector('english', body));

-- Query logs table for tracking semantic searches
CREATE TABLE IF NOT EXISTS rag.query_logs (
    id SERIAL PRIMARY KEY,
    query_text TEXT NOT NULL,
    query_embedding VECTOR(4096),
    results_count INTEGER DEFAULT 0,
    similarity_threshold REAL DEFAULT 0.7,
    execution_time_ms INTEGER,
    user_agent TEXT,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for query analysis
CREATE INDEX IF NOT EXISTS query_logs_created_at_idx ON rag.query_logs (created_at);

-- Feedback table for improving search quality
CREATE TABLE IF NOT EXISTS rag.feedback (
    id SERIAL PRIMARY KEY,
    query_log_id INTEGER REFERENCES rag.query_logs(id) ON DELETE CASCADE,
    document_id INTEGER REFERENCES rag.documents(id) ON DELETE CASCADE,
    relevance_score INTEGER CHECK (relevance_score >= 1 AND relevance_score <= 5),
    feedback_type VARCHAR(50) CHECK (feedback_type IN ('positive', 'negative', 'neutral')),
    comments TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for feedback analysis
CREATE INDEX IF NOT EXISTS feedback_query_log_idx ON rag.feedback (query_log_id);
CREATE INDEX IF NOT EXISTS feedback_document_idx ON rag.feedback (document_id);

-- Statistics view for monitoring
CREATE OR REPLACE VIEW rag.stats AS
SELECT 
    'documents' as table_name,
    COUNT(*) as total_count,
    COUNT(embedding) as embedded_count,
    AVG(file_size) as avg_file_size,
    MAX(created_at) as last_updated
FROM rag.documents
UNION ALL
SELECT 
    'query_logs' as table_name,
    COUNT(*) as total_count,
    COUNT(query_embedding) as embedded_count,
    AVG(execution_time_ms) as avg_file_size,
    MAX(created_at) as last_updated
FROM rag.query_logs;

-- Function for similarity search
CREATE OR REPLACE FUNCTION rag.search_documents(
    query_embedding VECTOR(4096),
    similarity_threshold REAL DEFAULT 0.7,
    max_results INTEGER DEFAULT 10,
    source_filter VARCHAR(100) DEFAULT NULL,
    topic_filter VARCHAR(100) DEFAULT NULL
)
RETURNS TABLE (
    id INTEGER,
    doc_id VARCHAR(255),
    title VARCHAR(500),
    body TEXT,
    similarity_score REAL,
    source VARCHAR(100),
    topic VARCHAR(100),
    category VARCHAR(100),
    priority REAL,
    metadata JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        d.id,
        d.doc_id,
        d.title,
        d.body,
        1 - (d.embedding <=> query_embedding) as similarity_score,
        d.source,
        d.topic,
        d.category,
        d.priority,
        d.metadata
    FROM rag.documents d
    WHERE d.embedding IS NOT NULL
        AND (source_filter IS NULL OR d.source = source_filter)
        AND (topic_filter IS NULL OR d.topic = topic_filter)
        AND (1 - (d.embedding <=> query_embedding)) >= similarity_threshold
    ORDER BY d.embedding <=> query_embedding
    LIMIT max_results;
END;
$$ LANGUAGE plpgsql;

-- Function to log queries
CREATE OR REPLACE FUNCTION rag.log_query(
    p_query_text TEXT,
    p_query_embedding VECTOR(1536),
    p_results_count INTEGER DEFAULT 0,
    p_similarity_threshold REAL DEFAULT 0.7,
    p_execution_time_ms INTEGER DEFAULT NULL,
    p_user_agent TEXT DEFAULT NULL,
    p_ip_address INET DEFAULT NULL
)
RETURNS INTEGER AS $$
DECLARE
    log_id INTEGER;
BEGIN
    INSERT INTO rag.query_logs (
        query_text, query_embedding, results_count, 
        similarity_threshold, execution_time_ms, user_agent, ip_address
    ) VALUES (
        p_query_text, p_query_embedding, p_results_count,
        p_similarity_threshold, p_execution_time_ms, p_user_agent, p_ip_address
    ) RETURNING id INTO log_id;
    
    RETURN log_id;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION rag.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_documents_updated_at 
    BEFORE UPDATE ON rag.documents 
    FOR EACH ROW EXECUTE FUNCTION rag.update_updated_at_column();

-- Grant permissions (adjust as needed for your setup)
-- GRANT USAGE ON SCHEMA rag TO your_app_user;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA rag TO your_app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA rag TO your_app_user;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA rag TO your_app_user;

COMMENT ON SCHEMA rag IS 'RAG (Retrieval-Augmented Generation) schema for OPERA Documentation semantic search';
COMMENT ON TABLE rag.documents IS 'OPERA documentation with vector embeddings for semantic search';
COMMENT ON TABLE rag.query_logs IS 'Log of semantic search queries for analytics';
COMMENT ON TABLE rag.feedback IS 'User feedback on search results for improving quality';
