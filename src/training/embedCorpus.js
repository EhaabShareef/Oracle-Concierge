import fs from 'node:fs/promises';
import path from 'node:path';
import { cfg } from '../config/index.js';
import { embedText } from '../rag/llmClient.js';
import { logger } from '../server/app.js';

const CORPUS_DIR = path.resolve(cfg.rag.corpusDir || 'data/rag/corpus');
const OUTPUT_DIR = path.resolve('data/rag/embeddings');

/**
 * Embed Corpus Service
 * Processes markdown files from corpus and generates vector embeddings
 */
export async function embedCorpus() {
  if (!cfg.rag.enabled) {
    logger.info('RAG is disabled, skipping corpus embedding');
    return { processed: 0, errors: 0 };
  }

  try {
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    
    const files = await fs.readdir(CORPUS_DIR);
    const markdownFiles = files.filter(f => f.endsWith('.md'));
    
    if (markdownFiles.length === 0) {
      logger.warn(`No markdown files found in ${CORPUS_DIR}. Run buildCorpus.js first.`);
      return { processed: 0, errors: 0 };
    }

    logger.info(`Processing ${markdownFiles.length} markdown files for embedding...`);
    
    let processed = 0;
    let errors = 0;
    const embeddings = [];

    for (const file of markdownFiles) {
      try {
        const filePath = path.join(CORPUS_DIR, file);
        const content = await fs.readFile(filePath, 'utf8');
        
        // Extract title from first line (should be # Title)
        const lines = content.split('\n');
        const title = lines[0].replace(/^#\s*/, '') || file.replace('.md', '');
        const body = content;
        
        // Generate embedding
        const embedding = await embedText(content);
        
        // Store embedding data
        const embeddingData = {
          doc_id: file.replace('.md', ''),
          title,
          body,
          embedding: embedding,
          source: 'corpus',
          created_at: new Date().toISOString(),
          file_size: content.length
        };
        
        embeddings.push(embeddingData);
        processed++;
        
        // Save individual embedding file
        const embeddingFile = path.join(OUTPUT_DIR, `${file.replace('.md', '')}.json`);
        await fs.writeFile(embeddingFile, JSON.stringify(embeddingData, null, 2), 'utf8');
        
        logger.debug(`Embedded: ${title} (${content.length} chars)`);
        
      } catch (error) {
        logger.error(`Failed to process ${file}:`, error.message);
        errors++;
      }
    }

    // Save embeddings index
    const indexFile = path.join(OUTPUT_DIR, 'embeddings-index.json');
    await fs.writeFile(indexFile, JSON.stringify({
      total_documents: processed,
      total_errors: errors,
      created_at: new Date().toISOString(),
      embeddings: embeddings.map(e => ({
        doc_id: e.doc_id,
        title: e.title,
        source: e.source,
        file_size: e.file_size
      }))
    }, null, 2), 'utf8');

    logger.info(`✅ Corpus embedding complete: ${processed} processed, ${errors} errors`);
    logger.info(`📁 Embeddings saved to: ${OUTPUT_DIR}`);
    
    return { processed, errors, embeddings };
    
  } catch (error) {
    logger.error('Corpus embedding failed:', error);
    throw error;
  }
}

/**
 * Load embeddings from files
 */
export async function loadEmbeddings() {
  try {
    const indexFile = path.join(OUTPUT_DIR, 'embeddings-index.json');
    const indexContent = await fs.readFile(indexFile, 'utf8');
    const index = JSON.parse(indexContent);
    
    const embeddings = [];
    for (const doc of index.embeddings) {
      const embeddingFile = path.join(OUTPUT_DIR, `${doc.doc_id}.json`);
      const embeddingContent = await fs.readFile(embeddingFile, 'utf8');
      const embeddingData = JSON.parse(embeddingContent);
      embeddings.push(embeddingData);
    }
    
    return embeddings;
  } catch (error) {
    logger.warn('Failed to load embeddings:', error.message);
    return [];
  }
}

/**
 * Search embeddings by similarity
 */
export async function searchEmbeddings(queryText, limit = cfg.rag.maxChunks) {
  const embeddings = await loadEmbeddings();
  if (embeddings.length === 0) {
    logger.warn('No embeddings available for search');
    return [];
  }
  
  const queryEmbedding = await embedText(queryText);
  
  // Calculate cosine similarity (simplified)
  const similarities = embeddings.map(doc => {
    const similarity = calculateCosineSimilarity(queryEmbedding, doc.embedding);
    return {
      ...doc,
      similarity_score: similarity
    };
  });
  
  // Sort by similarity and return top results
  return similarities
    .sort((a, b) => b.similarity_score - a.similarity_score)
    .filter(doc => doc.similarity_score >= cfg.rag.similarityThreshold)
    .slice(0, limit);
}

/**
 * Calculate cosine similarity between two vectors
 */
function calculateCosineSimilarity(vecA, vecB) {
  if (vecA.length !== vecB.length) {
    throw new Error('Vector dimensions must match');
  }
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);
  
  if (normA === 0 || normB === 0) return 0;
  
  return dotProduct / (normA * normB);
}

// CLI execution
if (import.meta.url === `file://${process.argv[1]}`) {
  embedCorpus().catch(err => {
    console.error('Failed to embed corpus:', err);
    process.exit(1);
  });
}
