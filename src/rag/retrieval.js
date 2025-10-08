import fs from 'node:fs/promises';
import path from 'node:path';
import { cfg } from '../config/index.js';
import { embedText } from './llmClient.js';
import { logger } from '../server/app.js';
import { isOperationalTable } from '../config/tablePriorities.js';

/**
 * RAG Retrieval Service
 * Provides semantic search over the corpus of database documentation
 */

/**
 * Get context chunks for a query using semantic search
 * Falls back to file-based search if vector store is not available
 */
export async function getContextChunks(queryText, limit = null) {
  try {
    const maxChunks = limit || cfg.rag.maxChunks;
    
    if (!cfg.rag.enabled) {
      logger.debug('RAG: Disabled, returning empty context');
      return [];
    }

    // Try vector-based retrieval first
    if (cfg.rag.provider === 'postgres') {
      return await getVectorContextChunks(queryText, maxChunks);
    }
    
    // Try embedding-based search with local files
    if (cfg.rag.provider === 'file') {
      return await getEmbeddingContextChunks(queryText, maxChunks);
    }
    
    // Fallback to file-based search
    return await getFileBasedContextChunks(queryText, maxChunks);
    
  } catch (error) {
    logger.error('RAG: Error retrieving context chunks:', error);
    // Return empty array on error to not break the LLM flow
    return [];
  }
}

/**
 * Get context chunks using vector similarity search (Postgres + pgvector)
 */
async function getVectorContextChunks(queryText, limit) {
  try {
    const { getPostgresPool } = await import('../db/postgres.js');
    const pool = await getPostgresPool();
    
    // Generate embedding for the query
    const queryEmbedding = await embedText(queryText);
    
    // Search for similar documents
    const { rows } = await pool.query(
      `SELECT doc_id, title, body, 1 - (embedding <=> $1) AS similarity_score
       FROM ${cfg.rag.schema}.documents
       WHERE 1 - (embedding <=> $1) > $2
       ORDER BY embedding <=> $1
       LIMIT $3`,
      [queryEmbedding, cfg.rag.similarityThreshold, limit]
    );
    
    logger.debug(`RAG: Found ${rows.length} vector matches for query`);
    
    return rows.map(row => ({
      docId: row.doc_id,
      title: row.title,
      body: row.body,
      score: row.similarity_score,
      source: 'vector'
    }));
    
  } catch (error) {
    logger.warn('RAG: Vector search failed, falling back to file search:', error.message);
    return await getFileBasedContextChunks(queryText, limit);
  }
}

/**
 * Get context chunks using embedding-based search with local files
 */
async function getEmbeddingContextChunks(queryText, limit) {
  try {
    // Import the embedding search function
    const { searchEmbeddings } = await import('../training/embedCorpus.js');
    
    const results = await searchEmbeddings(queryText, limit);
    
    logger.debug(`RAG: Found ${results.length} embedding matches for query`);
    
    return results.map(result => ({
      docId: result.doc_id,
      title: result.title,
      body: result.body,
      score: result.similarity_score,
      source: 'embedding'
    }));
    
  } catch (error) {
    logger.warn('RAG: Embedding search failed, falling back to file search:', error.message);
    return await getFileBasedContextChunks(queryText, limit);
  }
}

/**
 * Get context chunks using file-based text search (fallback method)
 */
async function getFileBasedContextChunks(queryText, limit) {
  try {
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    
    // Check if corpus directory exists
    try {
      await fs.access(corpusDir);
    } catch {
      logger.warn('RAG: Corpus directory does not exist, returning empty context');
      return [];
    }
    
    // Read all markdown files
    const files = await fs.readdir(corpusDir);
    const markdownFiles = files.filter(file => file.endsWith('.md') && file !== 'README.md');
    
    if (markdownFiles.length === 0) {
      logger.warn('RAG: No markdown files found in corpus');
      return [];
    }
    
    // Simple text-based matching with priority boosting
    const matches = [];
    
    for (const file of markdownFiles) {
      try {
        const filePath = path.join(corpusDir, file);
        const content = await fs.readFile(filePath, 'utf8');
        
        const baseScore = calculateTextSimilarity(queryText, content);
        
        if (baseScore > 0.1) { // Basic threshold
          // Extract table name from filename for priority check
          const tableName = file.replace('.md', '').split('__')[1]; // Remove schema prefix
          const priorityBoost = isOperationalTable(tableName) ? 0.3 : 0; // Boost operational tables
          
          const finalScore = Math.min(baseScore + priorityBoost, 1.0); // Cap at 1.0
          
          matches.push({
            docId: file.replace('.md', ''),
            title: extractTitle(content),
            body: content,
            score: finalScore,
            source: 'file',
            priority: isOperationalTable(tableName) ? 'operational' : 'normal'
          });
        }
      } catch (error) {
        logger.warn(`RAG: Error reading file ${file}:`, error.message);
      }
    }
    
    // Sort by score (operational tables will be boosted) and limit results
    matches.sort((a, b) => b.score - a.score);
    
    logger.debug(`RAG: Found ${matches.length} file matches for query`);
    
    return matches.slice(0, limit);
    
  } catch (error) {
    logger.error('RAG: File-based search failed:', error);
    return [];
  }
}

/**
 * Calculate simple text similarity score
 */
function calculateTextSimilarity(query, text) {
  const queryWords = query.toLowerCase().split(/\s+/).filter(word => word.length > 2);
  const textWords = text.toLowerCase().split(/\s+/);
  
  if (queryWords.length === 0) return 0;
  
  let matches = 0;
  const totalWords = queryWords.length;
  
  for (const queryWord of queryWords) {
    if (textWords.some(textWord => textWord.includes(queryWord))) {
      matches++;
    }
  }
  
  return matches / totalWords;
}

/**
 * Extract title from markdown content
 */
function extractTitle(content) {
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith('# ')) {
      return line.substring(2).trim();
    }
  }
  return 'Untitled';
}

/**
 * Get context chunks for specific table or schema
 */
export async function getTableContext(tableId, limit = 5) {
  try {
    const queryText = `table ${tableId} schema columns relationships`;
    return await getContextChunks(queryText, limit);
  } catch (error) {
    logger.error('RAG: Error getting table context:', error);
    return [];
  }
}

/**
 * Get context chunks for specific domain (e.g., guest management, reservations)
 */
export async function getDomainContext(domain, limit = 5) {
  try {
    const queryText = `${domain} management operations business`;
    return await getContextChunks(queryText, limit);
  } catch (error) {
    logger.error('RAG: Error getting domain context:', error);
    return [];
  }
}

/**
 * Get context chunks prioritizing operational tables
 */
export async function getOperationalContext(queryText, limit = 5) {
  try {
    const chunks = await getContextChunks(queryText, limit * 2); // Get more to filter
    
    // Prioritize operational tables
    const operationalChunks = chunks.filter(chunk => 
      chunk.priority === 'operational' || 
      chunk.title.includes('🔴') || 
      chunk.title.includes('🟡')
    );
    
    const normalChunks = chunks.filter(chunk => 
      chunk.priority !== 'operational' && 
      !chunk.title.includes('🔴') && 
      !chunk.title.includes('🟡')
    );
    
    // Return operational chunks first, then normal chunks
    const prioritizedChunks = [
      ...operationalChunks.slice(0, Math.ceil(limit * 0.7)), // 70% operational
      ...normalChunks.slice(0, Math.floor(limit * 0.3))      // 30% normal
    ];
    
    logger.debug(`RAG: Returning ${prioritizedChunks.length} prioritized chunks (${operationalChunks.length} operational)`);
    
    return prioritizedChunks.slice(0, limit);
    
  } catch (error) {
    logger.error('RAG: Error getting operational context:', error);
    return [];
  }
}

/**
 * Search corpus for specific terms
 */
export async function searchCorpus(searchTerms, options = {}) {
  try {
    const {
      limit = cfg.rag.maxChunks,
      includeBody = false,
      minScore = cfg.rag.similarityThreshold
    } = options;
    
    const queryText = Array.isArray(searchTerms) ? searchTerms.join(' ') : searchTerms;
    const chunks = await getContextChunks(queryText, limit);
    
    // Filter by minimum score
    const filteredChunks = chunks.filter(chunk => chunk.score >= minScore);
    
    // Optionally exclude body content to reduce response size
    if (!includeBody) {
      return filteredChunks.map(chunk => ({
        docId: chunk.docId,
        title: chunk.title,
        score: chunk.score,
        source: chunk.source,
        preview: chunk.body.substring(0, 200) + '...'
      }));
    }
    
    return filteredChunks;
    
  } catch (error) {
    logger.error('RAG: Error searching corpus:', error);
    return [];
  }
}

/**
 * Get corpus statistics
 */
export async function getCorpusStats() {
  try {
    if (!cfg.rag.enabled) {
      return { enabled: false };
    }
    
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    
    try {
      await fs.access(corpusDir);
    } catch {
      return { enabled: true, status: 'corpus_not_found' };
    }
    
    const files = await fs.readdir(corpusDir);
    const markdownFiles = files.filter(file => file.endsWith('.md'));
    
    // Calculate total size
    let totalSize = 0;
    for (const file of markdownFiles) {
      try {
        const filePath = path.join(corpusDir, file);
        const stats = await fs.stat(filePath);
        totalSize += stats.size;
      } catch (error) {
        logger.warn(`RAG: Error getting stats for ${file}:`, error.message);
      }
    }
    
    return {
      enabled: true,
      status: 'ready',
      files: markdownFiles.length,
      totalSize,
      corpusDir: cfg.rag.corpusDir,
      provider: cfg.rag.provider,
      similarityThreshold: cfg.rag.similarityThreshold
    };
    
  } catch (error) {
    logger.error('RAG: Error getting corpus stats:', error);
    return { enabled: true, status: 'error', error: error.message };
  }
}

/**
 * Refresh corpus index (for vector stores)
 */
export async function refreshCorpusIndex() {
  try {
    if (!cfg.rag.enabled || cfg.rag.provider !== 'postgres') {
      return { success: false, message: 'Vector indexing not supported for current configuration' };
    }
    
    // This would typically involve re-running the embedding script
    // For now, just return a status
    return { 
      success: true, 
      message: 'Corpus index refresh requested',
      note: 'Run the embedding script to update the vector index'
    };
    
  } catch (error) {
    logger.error('RAG: Error refreshing corpus index:', error);
    return { success: false, error: error.message };
  }
}
