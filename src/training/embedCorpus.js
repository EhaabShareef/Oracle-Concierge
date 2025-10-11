import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { cfg } from '../config/index.js';
import { embedText } from '../rag/llmClient.js';
import { logger } from '../server/app.js';
import { createEmbeddingTracker } from '../telemetry/embeddingTracker.js';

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

  let tracker;

  try {
    tracker = await createEmbeddingTracker({
      source: 'corpus',
      pipeline: 'embedCorpus',
      meta: { corpusDir: CORPUS_DIR, outputDir: OUTPUT_DIR },
    });

    logger.info(`Embedding tracker started: ${tracker.runId}`);

    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    const files = await fs.readdir(CORPUS_DIR);
    const markdownFiles = files.filter((f) => f.endsWith('.md'));

    if (markdownFiles.length === 0) {
      logger.warn(`No markdown files found in ${CORPUS_DIR}. Run buildCorpus.js first.`);
      await tracker.finalize({
        status: 'aborted',
        meta: { reason: 'no_markdown_files' },
      });
      return { processed: 0, errors: 0 };
    }

    logger.info(`Processing ${markdownFiles.length} markdown files for embedding...`);

    let processed = 0;
    let errors = 0;
    const embeddings = [];

    for (const file of markdownFiles) {
      const filePath = path.join(CORPUS_DIR, file);
      const docId = file.replace('.md', '');
      const chunkId = 'full';

      let content;
      try {
        content = await fs.readFile(filePath, 'utf8');
        const payloadHash = createHash('sha256').update(content).digest('hex');
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'read',
          status: 'ok',
          metadata: { filePath, payloadHash },
        });
      } catch (error) {
        errors++;
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'read',
          status: 'failed',
          error: error.message,
          metadata: { filePath },
        });
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'complete',
          status: 'failed',
          error: 'read_failure',
          metadata: { filePath },
        });
        logger.error(`Failed to read ${file}: ${error.message}`);
        continue;
      }

      const lines = content.split('\n');
      const title = lines[0].replace(/^#\s*/, '') || docId;
      const body = content;

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'embedding',
        status: 'pending',
        metadata: { filePath },
      });

      let embedding;
      const embedStart = performance.now();
      try {
        embedding = await embedText(content);
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'embedding',
          status: 'ok',
          durationMs: Math.round(performance.now() - embedStart),
          metadata: { vectorLength: embedding.length },
        });
      } catch (error) {
        errors++;
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'embedding',
          status: 'failed',
          durationMs: Math.round(performance.now() - embedStart),
          error: error.message,
        });
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'complete',
          status: 'failed',
          error: 'embedding_failure',
          metadata: { filePath },
        });
        logger.error(`Failed to embed ${file}: ${error.message}`);
        continue;
      }

      const embeddingData = {
        doc_id: docId,
        title,
        body,
        embedding,
        source: 'corpus',
        created_at: new Date().toISOString(),
        file_size: content.length,
      };

      const embeddingFile = path.join(OUTPUT_DIR, `${docId}.json`);
      const serialized = JSON.stringify(embeddingData, null, 2);
      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'artifact_write',
        status: 'pending',
        metadata: { target: embeddingFile },
      });

      const writeStart = performance.now();
      try {
        await fs.writeFile(embeddingFile, serialized, 'utf8');
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'artifact_write',
          status: 'ok',
          durationMs: Math.round(performance.now() - writeStart),
          metadata: { target: embeddingFile, bytes: Buffer.byteLength(serialized) },
        });
      } catch (error) {
        errors++;
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'artifact_write',
          status: 'failed',
          durationMs: Math.round(performance.now() - writeStart),
          error: error.message,
          metadata: { target: embeddingFile },
        });
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'complete',
          status: 'failed',
          error: 'artifact_write_failure',
          metadata: { filePath },
        });
        logger.error(`Failed to persist embedding for ${file}: ${error.message}`);
        continue;
      }

      embeddings.push(embeddingData);
      processed++;

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'complete',
        status: 'ok',
        metadata: { target: embeddingFile },
      });

      logger.debug(`Embedded: ${title} (${content.length} chars)`);
    }

    const indexFile = path.join(OUTPUT_DIR, 'embeddings-index.json');
    const indexPayload = JSON.stringify(
      {
        total_documents: processed,
        total_errors: errors,
        created_at: new Date().toISOString(),
        embeddings: embeddings.map((e) => ({
          doc_id: e.doc_id,
          title: e.title,
          source: e.source,
          file_size: e.file_size,
        })),
      },
      null,
      2,
    );

    await tracker.recordStage({
      docId: null,
      chunkId: null,
      stage: 'index_write',
      status: 'pending',
      metadata: { path: indexFile },
    });
    await fs.writeFile(indexFile, indexPayload, 'utf8');
    await tracker.recordStage({
      docId: null,
      chunkId: null,
      stage: 'index_write',
      status: 'ok',
      metadata: { path: indexFile },
    });

    logger.info(`�o. Corpus embedding complete: ${processed} processed, ${errors} errors`);
    logger.info(`dY"? Embeddings saved to: ${OUTPUT_DIR}`);

    await tracker.finalize({
      status: errors > 0 ? 'completed_with_errors' : 'completed',
      meta: { processed, errors, totalFiles: markdownFiles.length },
    });

    return { processed, errors, embeddings };
  } catch (error) {
    logger.error('Corpus embedding failed:', error);
    if (tracker) {
      await tracker.finalize({
        status: 'failed',
        error: error.message,
      });
    }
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

  const similarities = embeddings.map((doc) => {
    const similarity = calculateCosineSimilarity(queryEmbedding, doc.embedding);
    return {
      ...doc,
      similarity_score: similarity,
    };
  });

  return similarities
    .sort((a, b) => b.similarity_score - a.similarity_score)
    .filter((doc) => doc.similarity_score >= cfg.rag.similarityThreshold)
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

if (import.meta.url === `file://${process.argv[1]}`) {
  embedCorpus().catch((err) => {
    console.error('Failed to embed corpus:', err);
    process.exit(1);
  });
}
