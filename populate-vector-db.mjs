import { getPostgresPool } from './src/db/postgres.js';
import { embedText } from './src/rag/llmClient.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { createEmbeddingTracker } from './src/telemetry/embeddingTracker.js';
import { logger } from './src/server/app.js';

async function populateVectorDatabase() {
  console.log('dYs? Populating Vector Database with OPERA Documentation\n');

  const corpusDir = 'data/rag/corpus/opera-docs';
  let tracker;

  try {
    tracker = await createEmbeddingTracker({
      source: 'opera-docs',
      pipeline: 'vector-db-population',
      meta: { corpusDir, script: 'populate-vector-db.mjs' },
    });

    console.log(`📊 Embedding run ID: ${tracker.runId}`);
    logger?.info?.(`populate-vector-db run started`, { runId: tracker.runId, corpusDir });

    const pool = await getPostgresPool();
    console.log('�o. Connected to PostgreSQL');

    const schemaCheck = await pool.query(`
      SELECT schema_name 
      FROM information_schema.schemata 
      WHERE schema_name = 'rag'
    `);

    if (schemaCheck.rows.length === 0) {
      console.log('�?O RAG schema not found. Please run setup-rag-schema.mjs first');
      await tracker.finalize({
        status: 'aborted',
        meta: { reason: 'rag_schema_missing' },
      });
      return;
    }

    console.log('�o. RAG schema found');

    console.log('dY1 Clearing existing documents...');
    await pool.query('DELETE FROM rag.documents WHERE source = $1', ['opera-docs']);
    console.log('�o. Cleared existing OPERA documents');

    console.log(`dY"? Scanning ${corpusDir} for OPERA documentation...`);
    const files = await getAllMarkdownFiles(corpusDir);
    console.log(`dY", Found ${files.length} OPERA documentation files`);

    let processed = 0;
    let embedded = 0;
    let errors = 0;

    for (const filePath of files) {
      const docId = path.basename(filePath, '.md').replace(/[^a-zA-Z0-9_-]/g, '_');
      const chunkId = 'full';
      console.log(`\ndY"? Processing: ${filePath}`);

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
        console.log(`  �?O Error reading ${filePath}: ${error.message}`);
        processed++;
        continue;
      }

      const metadata = extractMetadata(content);
      const title = metadata.title || path.basename(filePath, '.md');
      const topic = metadata.topic || 'General';
      const category = metadata.category || 'Documentation';
      const priority = metadata.priority || 1.0;

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'embedding',
        status: 'pending',
        metadata: { filePath, topic, category },
      });

      let embedding;
      const embedStart = performance.now();
      try {
        console.log('  dY", Generating embedding...');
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
        console.log(`  �?O Error generating embedding for ${filePath}: ${error.message}`);
        processed++;
        continue;
      }

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'db_upsert',
        status: 'pending',
        metadata: { topic, category, priority },
      });

      const dbStart = performance.now();
      try {
        await pool.query(
          `
          INSERT INTO rag.documents 
          (doc_id, title, body, embedding, source, metadata, file_path, topic, category, priority)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `,
          [
            docId,
            title,
            content,
            JSON.stringify(embedding),
            'opera-docs',
            JSON.stringify(metadata),
            filePath,
            topic,
            category,
            priority,
          ],
        );

        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'db_upsert',
          status: 'ok',
          durationMs: Math.round(performance.now() - dbStart),
        });
        embedded++;
        console.log(`  �o. Embedded successfully`);
      } catch (error) {
        errors++;
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'db_upsert',
          status: 'failed',
          durationMs: Math.round(performance.now() - dbStart),
          error: error.message,
        });
        console.log(`  �?O Error inserting ${filePath}: ${error.message}`);
        processed++;
        continue;
      }

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'complete',
        status: 'ok',
        metadata: { topic, category, priority },
      });

      processed++;

      if (processed % 10 === 0) {
        console.log(
          `\ndY"S Progress: ${processed}/${files.length} files processed, ${embedded} embedded, ${errors} errors`,
        );
      }
    }

    console.log(`\ndYZ_ Vector Database Population Complete!`);
    console.log(`dY"S Final Stats:`);
    console.log(`   - Files processed: ${processed}`);
    console.log(`   - Successfully embedded: ${embedded}`);
    console.log(`   - Errors: ${errors}`);

    const stats = await pool.query(`
      SELECT COUNT(*) as total_docs,
             COUNT(embedding) as embedded_docs,
             COUNT(DISTINCT topic) as topics,
             COUNT(DISTINCT category) as categories
      FROM rag.documents 
      WHERE source = 'opera-docs'
    `);

    const result = stats.rows[0];
    console.log(`\ndY"^ Database Statistics:`);
    console.log(`   - Total documents: ${result.total_docs}`);
    console.log(`   - Embedded documents: ${result.embedded_docs}`);
    console.log(`   - Topics: ${result.topics}`);
    console.log(`   - Categories: ${result.categories}`);

    if (result.embedded_docs > 0) {
      console.log(`\n�o. Vector search is now ready!`);
      console.log(`dY'� Your RAG system will now use vector search instead of file search`);
    } else {
      console.log(`\n�?O No documents were embedded. Check the errors above.`);
    }

    await tracker.finalize({
      status: errors > 0 ? 'completed_with_errors' : 'completed',
      meta: { processed, embedded, errors, totalFiles: files.length },
    });
  } catch (error) {
    console.log(`�?O Error populating vector database: ${error.message}`);
    console.log('Stack trace:', error.stack);
    if (tracker) {
      await tracker.finalize({
        status: 'failed',
        error: error.message,
      });
    }
  }
}

async function getAllMarkdownFiles(dir) {
  const files = [];

  async function scanDirectory(currentDir) {
    const entries = await fs.readdir(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        await scanDirectory(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  }

  await scanDirectory(dir);
  return files;
}

function extractMetadata(content) {
  const metadata = {};

  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    metadata.title = titleMatch[1];
  }

  const topicMatch = content.match(/\*\*Topic\*\*:\s*(.+)/);
  if (topicMatch) {
    metadata.topic = topicMatch[1];
  }

  const categoryMatch = content.match(/\*\*Category\*\*:\s*(.+)/);
  if (categoryMatch) {
    metadata.category = categoryMatch[1];
  }

  const priorityMatch = content.match(/\*\*Priority\*\*:\s*(.+)/);
  if (priorityMatch) {
    metadata.priority = parseFloat(priorityMatch[1]);
  }

  return metadata;
}

populateVectorDatabase().catch(console.error);
