import 'dotenv/config';

function buildOracleConnectString() {
  const host = process.env.ORACLE_HOST;
  const port = Number(process.env.ORACLE_PORT || 1521);
  const serviceName = process.env.ORACLE_SERVICE_NAME;
  const sid = process.env.ORACLE_SID;
  
  if (!host) {
    throw new Error('ORACLE_HOST is required');
  }
  
  if (!serviceName && !sid) {
    throw new Error('Either ORACLE_SERVICE_NAME or ORACLE_SID is required');
  }
  
  // Prefer SERVICE_NAME if both are provided
  const identifier = serviceName || sid;
  
  return `${host}:${port}/${identifier}`;
}

export const cfg = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 8080),

  oracle: {
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    host: process.env.ORACLE_HOST,
    port: Number(process.env.ORACLE_PORT || 1521),
    serviceName: process.env.ORACLE_SERVICE_NAME,
    sid: process.env.ORACLE_SID,
    connectString: buildOracleConnectString(),
    poolMin: Number(process.env.ORACLE_POOL_MIN || 1),
    poolMax: Number(process.env.ORACLE_POOL_MAX || 8),
    callTimeout: Number(process.env.ORACLE_CALL_TIMEOUT_MS || 15000),
    maxRows: Number(process.env.ORACLE_MAX_ROWS || 2000),
  },

  mysql: {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  },

  postgres: {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT || 5432),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DATABASE,
    ssl: process.env.POSTGRES_SSL === 'true',
  },

  // Database type selection
  database: {
    type: process.env.DATABASE_TYPE || 'mysql', // 'mysql' or 'postgres'
  },

  limits: {
    defaultLimit: Number(process.env.DEFAULT_LIMIT || 200),
    maxLimit: Number(process.env.MAX_LIMIT || 2000),
  },

  // RAG (Retrieval-Augmented Generation) configuration
  rag: {
    enabled: process.env.RAG_ENABLED === 'true',
    provider: process.env.RAG_VECTOR_PROVIDER || 'postgres', // 'postgres', 'pinecone', 'qdrant', etc.
    schema: process.env.RAG_VECTOR_SCHEMA || 'rag',
    corpusDir: process.env.RAG_CORPUS_DIR || 'data/rag/corpus',
    maxChunks: Number(process.env.RAG_MAX_CHUNKS || 4),
    similarityThreshold: Number(process.env.RAG_SIMILARITY_THRESHOLD || 0.7),
  },

  // LLM (Large Language Model) configuration
  llm: {
    provider: process.env.LLM_PROVIDER || 'ollama', // 'ollama', 'openai', 'azure', etc.
    host: process.env.LLM_HOST || 'http://localhost:11434',
    model: process.env.LLM_MODEL || 'llama3.1:8b',
    embedModel: process.env.LLM_EMBED_MODEL || 'nomic-embed-text',
    apiKey: process.env.LLM_API_KEY, // For OpenAI/Azure
    temperature: Number(process.env.LLM_TEMPERATURE || 0.1),
    maxTokens: Number(process.env.LLM_MAX_TOKENS || 2048),
    timeout: Number(process.env.LLM_TIMEOUT_MS || 30000),
  }
};
