-- RAG Vector Store Schema for PostgreSQL with pgvector extension
-- This schema supports semantic search and document storage for the Query Concierge

-- Enable pgvector extension (requires pgvector to be installed)
CREATE EXTENSION IF NOT EXISTS vector;

-- Create RAG schema
CREATE SCHEMA IF NOT EXISTS rag;

-- Documents table for storing corpus documents with embeddings
CREATE TABLE IF NOT EXISTS rag.documents (
    id SERIAL PRIMARY KEY,
    doc_id VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    body TEXT NOT NULL,
    embedding VECTOR(1536), -- Adjust dimension based on your embedding model
    source VARCHAR(100) DEFAULT 'corpus',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    file_size INTEGER,
    
    -- Indexes for performance
    CONSTRAINT documents_doc_id_check CHECK (doc_id ~ '^[a-zA-Z0-9_\-\.]+$')
);

-- Index for similarity search (using pgvector's HNSW algorithm)
CREATE INDEX IF NOT EXISTS documents_embedding_idx ON rag.documents 
USING hnsw (embedding vector_cosine_ops) 
WITH (m = 16, ef_construction = 64);

-- Index for metadata searches
CREATE INDEX IF NOT EXISTS documents_metadata_idx ON rag.documents USING GIN (metadata);

-- Index for source filtering
CREATE INDEX IF NOT EXISTS documents_source_idx ON rag.documents (source);

-- Index for title searches
CREATE INDEX IF NOT EXISTS documents_title_idx ON rag.documents USING GIN (to_tsvector('english', title));

-- Index for full-text search on body
CREATE INDEX IF NOT EXISTS documents_body_idx ON rag.documents USING GIN (to_tsvector('english', body));

-- Chunks table for storing smaller document segments (optional)
CREATE TABLE IF NOT EXISTS rag.chunks (
    id SERIAL PRIMARY KEY,
    doc_id VARCHAR(255) NOT NULL REFERENCES rag.documents(doc_id) ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL,
    embedding VECTOR(1536),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(doc_id, chunk_index)
);

-- Index for chunk similarity search
CREATE INDEX IF NOT EXISTS chunks_embedding_idx ON rag.chunks 
USING hnsw (embedding vector_cosine_ops) 
WITH (m = 16, ef_construction = 64);

-- Query logs table for tracking semantic searches
CREATE TABLE IF NOT EXISTS rag.query_logs (
    id SERIAL PRIMARY KEY,
    query_text TEXT NOT NULL,
    query_embedding VECTOR(1536),
    results_count INTEGER DEFAULT 0,
    similarity_threshold REAL DEFAULT 0.7,
    execution_time_ms INTEGER,
    user_agent TEXT,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index for query analysis will be created separately
);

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

-- Index for query analysis
CREATE INDEX IF NOT EXISTS query_logs_created_at_idx ON rag.query_logs (created_at);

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
    'chunks' as table_name,
    COUNT(*) as total_count,
    COUNT(embedding) as embedded_count,
    AVG(LENGTH(content)) as avg_file_size,
    MAX(created_at) as last_updated
FROM rag.chunks
UNION ALL
SELECT 
    'query_logs' as table_name,
    COUNT(*) as total_count,
    COUNT(query_embedding) as embedded_count,
    AVG(execution_time_ms) as avg_file_size,
    MAX(created_at) as last_updated
FROM rag.query_logs;

-- Functions for similarity search
CREATE OR REPLACE FUNCTION rag.search_documents(
    query_embedding VECTOR(1536),
    similarity_threshold REAL DEFAULT 0.7,
    max_results INTEGER DEFAULT 10,
    source_filter VARCHAR(100) DEFAULT NULL
)
RETURNS TABLE (
    id INTEGER,
    doc_id VARCHAR(255),
    title VARCHAR(500),
    body TEXT,
    similarity_score REAL,
    source VARCHAR(100),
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
        d.metadata
    FROM rag.documents d
    WHERE d.embedding IS NOT NULL
        AND (source_filter IS NULL OR d.source = source_filter)
        AND (1 - (d.embedding <=> query_embedding)) >= similarity_threshold
    ORDER BY d.embedding <=> query_embedding
    LIMIT max_results;
END;
$$ LANGUAGE plpgsql;

-- Function for chunk search
CREATE OR REPLACE FUNCTION rag.search_chunks(
    query_embedding VECTOR(1536),
    similarity_threshold REAL DEFAULT 0.7,
    max_results INTEGER DEFAULT 10,
    doc_filter VARCHAR(255) DEFAULT NULL
)
RETURNS TABLE (
    id INTEGER,
    doc_id VARCHAR(255),
    chunk_index INTEGER,
    content TEXT,
    similarity_score REAL,
    metadata JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        c.id,
        c.doc_id,
        c.chunk_index,
        c.content,
        1 - (c.embedding <=> query_embedding) as similarity_score,
        c.metadata
    FROM rag.chunks c
    WHERE c.embedding IS NOT NULL
        AND (doc_filter IS NULL OR c.doc_id = doc_filter)
        AND (1 - (c.embedding <=> query_embedding)) >= similarity_threshold
    ORDER BY c.embedding <=> query_embedding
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

-- Sample data insertion (for testing)
INSERT INTO rag.documents (doc_id, title, body, source, metadata) VALUES
('sample_table_1', 'Sample Table Documentation', 
 'This is a sample table with sample columns and relationships.', 
 'corpus', '{"type": "table", "schema": "sample"}')
ON CONFLICT (doc_id) DO NOTHING;

-- Grant permissions (adjust as needed for your setup)
-- GRANT USAGE ON SCHEMA rag TO your_app_user;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA rag TO your_app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA rag TO your_app_user;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA rag TO your_app_user;

COMMENT ON SCHEMA rag IS 'RAG (Retrieval-Augmented Generation) schema for Query Concierge semantic search';
COMMENT ON TABLE rag.documents IS 'Main documents table with vector embeddings for semantic search';
COMMENT ON TABLE rag.chunks IS 'Document chunks for fine-grained semantic search';
COMMENT ON TABLE rag.query_logs IS 'Log of semantic search queries for analytics';
COMMENT ON TABLE rag.feedback IS 'User feedback on search results for improving quality';
