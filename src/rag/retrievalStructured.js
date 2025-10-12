import fs from 'node:fs/promises';
import path from 'node:path';
import { cfg } from '../config/index.js';
import { embedText } from './llmClient.js';
import { logger } from '../server/app.js';
import { isOperationalTable } from '../config/tablePriorities.js';

/**
 * Enhanced RAG Retrieval Service with Structured Corpus Support
 * 
 * This retrieval system leverages the hierarchical corpus structure:
 * - Priority-based folder boosting
 * - Category-aware search
 * - Optimized for OPERA documentation and core tables
 */

/**
 * Folder priority configuration
 * Higher values = higher priority in results
 */
const FOLDER_PRIORITIES = {
  'opera-docs': 1.0,                    // Highest: User guide documentation
  'opera-schema/core/profiles': 0.8,   // Core operational: Profiles
  'opera-schema/core/reservations': 0.8, // Core operational: Reservations
  'opera-schema/core/financial': 0.8,  // Core operational: Financial
  'opera-schema/core/rooms': 0.8,      // Core operational: Rooms
  'opera-schema/operations/rates': 0.5, // Operations: Rates
  'opera-schema/operations/catering': 0.5, // Operations: Catering
  'opera-schema/operations/membership': 0.5, // Operations: Membership
  'opera-schema/operations/transactions': 0.5, // Operations: Transactions
  'opera-schema/system/configuration': 0.3, // System: Configuration
  'opera-schema/system/interfaces': 0.3, // System: Interfaces
  'opera-schema/system/statistics': 0.3, // System: Statistics
  'opera-schema/system/compliance': 0.3, // System: Compliance
  'opera-schema/other': 0.1,           // Other OPERA tables
  'operablob-schema': 0.1,             // OPERABLOB schema
  'oxi-schema': 0.1,                   // OXI schema
  'appqossys-schema': 0.05,            // System monitoring
  'other-schemas': 0.0                 // Other schemas (no boost)
};

/**
 * Get priority boost for a file based on its folder path
 */
function getFolderPriorityBoost(relativePath) {
  for (const [folder, boost] of Object.entries(FOLDER_PRIORITIES)) {
    if (relativePath.startsWith(folder)) {
      return boost;
    }
  }
  return 0.0;
}

/**
 * Get category label from folder path
 */
function getCategoryFromPath(relativePath) {
  if (relativePath.startsWith('opera-docs')) return 'documentation';
  if (relativePath.includes('/core/')) return 'core';
  if (relativePath.includes('/operations/')) return 'operations';
  if (relativePath.includes('/system/')) return 'system';
  return 'other';
}

/**
 * Recursively read all markdown files from a directory
 */
async function readMarkdownFilesRecursive(dir, baseDir, results = []) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        await readMarkdownFilesRecursive(fullPath, baseDir, results);
      } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') {
        const relativePath = path.relative(baseDir, fullPath);
        const relativeDir = path.dirname(relativePath);
        
        results.push({
          file: entry.name,
          dir: dir,
          relativePath,
          relativeDir: relativeDir === '.' ? '' : relativeDir
        });
      }
    }
  } catch (error) {
    // Ignore errors for missing directories
  }
  
  return results;
}

/**
 * Get context chunks using semantic search with structured corpus
 */
export async function getContextChunks(queryText, limit = null) {
  try {
    const maxChunks = limit || cfg.rag.maxChunks;
    
    if (!cfg.rag.enabled) {
      logger.debug('RAG: Disabled, returning empty context');
      return [];
    }

    // Try vector-based retrieval first (if available)
    if (cfg.rag.provider === 'postgres') {
      return await getVectorContextChunks(queryText, maxChunks);
    }
    
    // Use file-based search with structured corpus
    return await getFileBasedContextChunks(queryText, maxChunks);
    
  } catch (error) {
    logger.error('RAG: Error retrieving context chunks:', error);
    return [];
  }
}

/**
 * Get context chunks using file-based text search with structured corpus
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
    
    // Recursively read all markdown files with their folder structure
    const allFiles = await readMarkdownFilesRecursive(corpusDir, corpusDir);
    
    if (allFiles.length === 0) {
      logger.warn('RAG: No markdown files found in corpus');
      return [];
    }
    
    logger.debug(`RAG: Searching ${allFiles.length} files across structured corpus`);
    
    // Simple text-based matching with folder-based priority boosting
    const matches = [];
    
    for (const fileInfo of allFiles) {
      try {
        const filePath = path.join(fileInfo.dir, fileInfo.file);
        const content = await fs.readFile(filePath, 'utf8');
        
        const baseScore = calculateTextSimilarity(queryText, content);
        
        if (baseScore > 0.1) { // Basic threshold
          // Get folder-based priority boost
          const folderBoost = getFolderPriorityBoost(fileInfo.relativeDir);
          const category = getCategoryFromPath(fileInfo.relativeDir);
          
          const finalScore = Math.min(baseScore + folderBoost, 1.0); // Cap at 1.0
          
          matches.push({
            docId: fileInfo.file.replace('.md', ''),
            title: extractTitle(content),
            body: content,
            score: finalScore,
            baseScore,
            folderBoost,
            source: category,
            folder: fileInfo.relativeDir,
            priority: category
          });
        }
      } catch (error) {
        logger.warn(`RAG: Error reading file ${fileInfo.file}:`, error.message);
      }
    }
    
    // Sort by score (folder boosts will prioritize core operational tables)
    matches.sort((a, b) => b.score - a.score);
    
    logger.debug(`RAG: Found ${matches.length} file matches for query`);
    
    // Log top results for debugging
    if (matches.length > 0) {
      logger.debug('RAG: Top 5 results:');
      matches.slice(0, 5).forEach((m, i) => {
        logger.debug(`  ${i + 1}. ${m.title} (score: ${m.score.toFixed(3)}, base: ${m.baseScore.toFixed(3)}, boost: ${m.folderBoost.toFixed(3)}, folder: ${m.folder})`);
      });
    }
    
    return matches.slice(0, limit);
    
  } catch (error) {
    logger.error('RAG: File-based search failed:', error);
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
      `SELECT doc_id, title, body, 1 - (embedding <=> $1::vector) AS similarity_score
       FROM ${cfg.rag.schema}.documents
       WHERE 1 - (embedding <=> $1::vector) > $2
       ORDER BY embedding <=> $1::vector
       LIMIT $3`,
      [`[${queryEmbedding.join(',')}]`, cfg.rag.similarityThreshold, limit]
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
 * Now leverages folder structure for better prioritization
 */
export async function getOperationalContext(queryText, limit = 5) {
  try {
    const chunks = await getContextChunks(queryText, limit * 2); // Get more to filter
    
    // Prioritize by category (folder structure already handles this)
    const documentationChunks = chunks.filter(chunk => chunk.source === 'documentation');
    const coreChunks = chunks.filter(chunk => chunk.source === 'core');
    const operationsChunks = chunks.filter(chunk => chunk.source === 'operations');
    const otherChunks = chunks.filter(chunk => !['documentation', 'core', 'operations'].includes(chunk.source));
    
    // Return prioritized chunks
    const prioritizedChunks = [
      ...documentationChunks.slice(0, Math.ceil(limit * 0.4)),  // 40% documentation
      ...coreChunks.slice(0, Math.ceil(limit * 0.4)),          // 40% core tables
      ...operationsChunks.slice(0, Math.ceil(limit * 0.15)),   // 15% operations
      ...otherChunks.slice(0, Math.floor(limit * 0.05))        // 5% other
    ];
    
    logger.debug(`RAG: Returning ${prioritizedChunks.length} prioritized chunks (${documentationChunks.length} docs, ${coreChunks.length} core, ${operationsChunks.length} operations)`);
    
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
      minScore = cfg.rag.similarityThreshold,
      category = null // Filter by category: 'core', 'operations', 'system', 'documentation'
    } = options;
    
    const queryText = Array.isArray(searchTerms) ? searchTerms.join(' ') : searchTerms;
    const chunks = await getContextChunks(queryText, limit * 2); // Get more for filtering
    
    // Filter by category if specified
    let filteredChunks = chunks;
    if (category) {
      filteredChunks = chunks.filter(chunk => chunk.source === category);
    }
    
    // Filter by minimum score
    filteredChunks = filteredChunks.filter(chunk => chunk.score >= minScore);
    
    // Limit results
    filteredChunks = filteredChunks.slice(0, limit);
    
    // Optionally exclude body content to reduce response size
    if (!includeBody) {
      return filteredChunks.map(chunk => ({
        docId: chunk.docId,
        title: chunk.title,
        score: chunk.score,
        source: chunk.source,
        folder: chunk.folder,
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
    
    // Recursively read all files
    const allFiles = await readMarkdownFilesRecursive(corpusDir, corpusDir);
    
    // Calculate stats by folder
    const folderStats = {};
    let totalSize = 0;
    
    for (const fileInfo of allFiles) {
      const folder = fileInfo.relativeDir || 'root';
      if (!folderStats[folder]) {
        folderStats[folder] = { count: 0, size: 0 };
      }
      
      try {
        const filePath = path.join(fileInfo.dir, fileInfo.file);
        const stats = await fs.stat(filePath);
        folderStats[folder].count++;
        folderStats[folder].size += stats.size;
        totalSize += stats.size;
      } catch (error) {
        logger.warn(`RAG: Error getting stats for ${fileInfo.file}:`, error.message);
      }
    }
    
    return {
      enabled: true,
      status: 'ready',
      files: allFiles.length,
      totalSize,
      corpusDir: cfg.rag.corpusDir,
      provider: cfg.rag.provider,
      similarityThreshold: cfg.rag.similarityThreshold,
      structure: 'hierarchical',
      folderStats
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

