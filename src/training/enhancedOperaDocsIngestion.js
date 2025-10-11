import fs from 'fs/promises';
import path from 'path';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { logger } from '../server/app.js';
import { cfg } from '../config/index.js';
import { embedText } from '../rag/llmClient.js';
import { createEmbeddingTracker } from '../telemetry/embeddingTracker.js';

/**
 * Enhanced OPERA Documentation Ingestion System
 * 
 * This system processes the organized OPERA documentation files from
 * data/opera-docs-input/_Grouped/ and creates a comprehensive RAG corpus.
 * 
 * Features:
 * - Real-time progress tracking
 * - File-by-file processing with status updates
 * - Embedding generation for vector search
 * - Hierarchical organization preservation
 * - Progress persistence and resumption
 */

const OUTPUT_DIR = path.resolve(cfg.rag.corpusDir, 'opera-docs');
const INPUT_DIR = path.resolve('data/opera-docs-input/_Grouped');
const PROGRESS_FILE = path.resolve(OUTPUT_DIR, '_ingestion_progress.json');

// Global state for progress tracking
let ingestionState = {
  isRunning: false,
  totalFiles: 0,
  processedFiles: 0,
  currentFile: '',
  startTime: null,
  errors: [],
  successRate: 0,
  embeddingProgress: 0,
  lastUpdated: new Date().toISOString()
};

/**
 * Get current ingestion status
 */
export async function getIngestionStatus() {
  try {
    // Load progress from file if exists
    try {
      const progressData = await fs.readFile(PROGRESS_FILE, 'utf-8');
      const savedProgress = JSON.parse(progressData);
      ingestionState = { ...ingestionState, ...savedProgress };
    } catch (error) {
      // Progress file doesn't exist, use default state
    }

    return {
      ...ingestionState,
      inProgress: ingestionState.isRunning,
      totalFiles: ingestionState.totalFiles,
      processedFiles: ingestionState.processedFiles,
      currentFile: ingestionState.currentFile,
      successRate: ingestionState.successRate,
      embeddingProgress: ingestionState.embeddingProgress,
      lastUpdated: ingestionState.lastUpdated
    };
  } catch (error) {
    logger.error('Error getting ingestion status:', error);
    return {
      isRunning: false,
      totalFiles: 0,
      processedFiles: 0,
      currentFile: '',
      successRate: 0,
      embeddingProgress: 0,
      lastUpdated: new Date().toISOString()
    };
  }
}

/**
 * Start enhanced OPERA documentation ingestion
 */
export async function startEnhancedIngestion() {
  if (ingestionState.isRunning) {
    throw new Error('Ingestion is already running');
  }

  try {
    ingestionState.isRunning = true;
    ingestionState.startTime = new Date().toISOString();
    ingestionState.errors = [];
    ingestionState.processedFiles = 0;
    ingestionState.embeddingProgress = 0;
    
    logger.info('Starting enhanced OPERA documentation ingestion...');
    
    // Create directories
    await fs.mkdir(INPUT_DIR, { recursive: true });
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    // Count total files
    const totalFiles = await countTotalFiles(INPUT_DIR);
    ingestionState.totalFiles = totalFiles;
    
    logger.info(`Found ${totalFiles} files to process`);
    
    // Process files recursively
    await processDirectory(INPUT_DIR, OUTPUT_DIR);
    
    // Generate embeddings for processed files
    await generateEmbeddings();
    
    ingestionState.isRunning = false;
    ingestionState.successRate = Math.round((ingestionState.processedFiles / totalFiles) * 100);
    ingestionState.lastUpdated = new Date().toISOString();
    
    await saveProgress();
    
    logger.info('Enhanced OPERA documentation ingestion complete!');
    
    return {
      success: true,
      totalFiles: ingestionState.totalFiles,
      processedFiles: ingestionState.processedFiles,
      successRate: ingestionState.successRate,
      errors: ingestionState.errors
    };

  } catch (error) {
    ingestionState.isRunning = false;
    ingestionState.errors.push(error.message);
    await saveProgress();
    
    logger.error('Enhanced ingestion failed:', error);
    throw error;
  }
}

/**
 * Count total files recursively
 */
async function countTotalFiles(dir) {
  let count = 0;
  
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        count += await countTotalFiles(path.join(dir, entry.name));
      } else if (entry.name.endsWith('.md')) {
        count++;
      }
    }
  } catch (error) {
    logger.warn(`Could not read directory ${dir}:`, error.message);
  }
  
  return count;
}

/**
 * Process directory recursively
 */
async function processDirectory(inputDir, outputDir) {
  try {
    const entries = await fs.readdir(inputDir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        // Recursively process subdirectories
        const subInputDir = path.join(inputDir, entry.name);
        const subOutputDir = path.join(outputDir, entry.name);
        await fs.mkdir(subOutputDir, { recursive: true });
        await processDirectory(subInputDir, subOutputDir);
      } else if (entry.name.endsWith('.md')) {
        // Process markdown file
        await processFile(path.join(inputDir, entry.name), outputDir);
      }
    }
  } catch (error) {
    logger.warn(`Could not process directory ${inputDir}:`, error.message);
  }
}

/**
 * Process individual file
 */
async function processFile(inputPath, outputDir) {
  try {
    ingestionState.currentFile = path.relative(INPUT_DIR, inputPath);
    ingestionState.lastUpdated = new Date().toISOString();
    await saveProgress();
    
    logger.info(`Processing: ${ingestionState.currentFile}`);
    
    // Read file content
    const content = await fs.readFile(inputPath, 'utf-8');
    
    // Extract metadata from path
    const relativePath = path.relative(INPUT_DIR, inputPath);
    const pathParts = relativePath.split(path.sep);
    const topic = pathParts[0] || 'General';
    const category = pathParts[1] || 'General';
    const filename = path.basename(inputPath, '.md');
    
    // Enhance the document
    const enhancedDoc = enhanceOperaDocument(topic, category, filename, content, inputPath);
    
    // Save to output directory
    const outputPath = path.join(outputDir, path.basename(inputPath));
    await fs.writeFile(outputPath, enhancedDoc);
    
    ingestionState.processedFiles++;
    ingestionState.successRate = Math.round((ingestionState.processedFiles / ingestionState.totalFiles) * 100);
    ingestionState.lastUpdated = new Date().toISOString();
    await saveProgress();
    
    logger.info(`Processed: ${ingestionState.currentFile} (${ingestionState.processedFiles}/${ingestionState.totalFiles})`);
    
  } catch (error) {
    logger.error(`Error processing ${inputPath}:`, error);
    ingestionState.errors.push(`Failed to process ${inputPath}: ${error.message}`);
  }
}

/**
 * Enhance OPERA document with metadata
 */
function enhanceOperaDocument(topic, category, filename, content, sourcePath) {
  const lines = [];
  
  // Header with metadata
  lines.push(`# ${filename.replace(/_/g, ' ')}`);
  lines.push('');
  lines.push(`**Topic**: ${topic}`);
  lines.push(`**Category**: ${category}`);
  lines.push(`**Source**: ${path.relative(INPUT_DIR, sourcePath)}`);
  lines.push(`**Generated**: ${new Date().toISOString()}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  
  // Add priority boost information
  lines.push('## RAG Configuration');
  lines.push('');
  lines.push('- **Priority**: Highest (1.0) - OPERA Documentation');
  lines.push('- **Search Methods**: File-based + Vector search');
  lines.push('- **Category**: OPERA User Guide');
  lines.push('- **Topic**: ' + topic);
  lines.push('');
  lines.push('---');
  lines.push('');
  
  // Original content
  lines.push('## Documentation Content');
  lines.push('');
  lines.push(content);
  
  return lines.join('\n');
}

/**
 * Generate embeddings for processed files
 */
async function generateEmbeddings() {
  let tracker;

  try {
    logger.info('Generating embeddings for vector search...');

    const files = await getAllMarkdownFiles(OUTPUT_DIR);
    tracker = await createEmbeddingTracker({
      source: 'opera-docs',
      pipeline: 'enhanced-ingestion-embeddings',
      meta: { outputDir: OUTPUT_DIR, totalFiles: files.length },
    });
    logger.info(`Embedding tracker for ingestion: ${tracker.runId}`);

    if (files.length === 0) {
      logger.warn('No OPERA documentation files ready for embedding.');
      ingestionState.embeddingProgress = 100;
      ingestionState.lastUpdated = new Date().toISOString();
      await saveProgress();
      await tracker.finalize({
        status: 'aborted',
        meta: { reason: 'no_markdown_files' },
      });
      return;
    }

    let processed = 0;
    let errors = 0;
    const updateProgress = async () => {
      const completed = processed + errors;
      ingestionState.embeddingProgress = Math.round((completed / files.length) * 100);
      ingestionState.lastUpdated = new Date().toISOString();
      await saveProgress();
    };

    for (const file of files) {
      const relativePath = path.relative(OUTPUT_DIR, file) || path.basename(file);
      const docId = relativePath.replace(/\\/g, '/').replace(/\.md$/, '');
      const chunkId = 'full';

      let content;
      try {
        content = await fs.readFile(file, 'utf-8');
        const rawHash = createHash('sha256').update(content).digest('hex');
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'read',
          status: 'ok',
          metadata: { filePath: file, relativePath, payloadHash: rawHash },
        });
      } catch (error) {
        errors++;
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'read',
          status: 'failed',
          error: error.message,
          metadata: { filePath: file, relativePath },
        });
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'complete',
          status: 'failed',
          error: 'read_failure',
          metadata: { filePath: file, relativePath },
        });
        logger.warn(`Failed to read ${file}:`, error.message);
        await updateProgress();
        continue;
      }

      const contentStart = content.indexOf('## Documentation Content');
      const mainContent = contentStart > -1 ? content.substring(contentStart + 25) : content;
      const payloadHash = createHash('sha256').update(mainContent).digest('hex');

      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'embedding',
        status: 'pending',
        metadata: { filePath: file, relativePath, payloadHash },
      });

      const embedStart = performance.now();
      try {
        const vector = await embedText(mainContent);
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'embedding',
          status: 'ok',
          durationMs: Math.round(performance.now() - embedStart),
          metadata: { vectorLength: Array.isArray(vector) ? vector.length : undefined },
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
          metadata: { filePath: file, relativePath, payloadHash },
        });
        await tracker.recordStage({
          docId,
          chunkId,
          stage: 'complete',
          status: 'failed',
          error: 'embedding_failure',
          metadata: { filePath: file, relativePath },
        });
        logger.warn(`Failed to generate embedding for ${file}:`, error.message);
        await updateProgress();
        continue;
      }

      processed++;
      await tracker.recordStage({
        docId,
        chunkId,
        stage: 'complete',
        status: 'ok',
        metadata: { filePath: file, relativePath },
      });

      await updateProgress();
      logger.info(`Generated embedding: ${path.basename(file)} (${processed}/${files.length})`);
    }

    logger.info('Embedding generation complete!');
    ingestionState.embeddingProgress = 100;
    ingestionState.lastUpdated = new Date().toISOString();
    await saveProgress();

    await tracker.finalize({
      status: errors > 0 ? 'completed_with_errors' : 'completed',
      meta: { processed, errors, totalFiles: files.length },
    });
  } catch (error) {
    logger.error('Error generating embeddings:', error);
    if (tracker) {
      await tracker.finalize({
        status: 'failed',
        error: error.message,
      });
    }
  }
}

/**
 * Get all markdown files recursively
 */
async function getAllMarkdownFiles(dir) {
  const files = [];
  
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const subFiles = await getAllMarkdownFiles(path.join(dir, entry.name));
        files.push(...subFiles);
      } else if (entry.name.endsWith('.md') && !entry.name.startsWith('_')) {
        files.push(path.join(dir, entry.name));
      }
    }
  } catch (error) {
    logger.warn(`Could not read directory ${dir}:`, error.message);
  }
  
  return files;
}

/**
 * Save progress to file
 */
async function saveProgress() {
  try {
    await fs.writeFile(PROGRESS_FILE, JSON.stringify(ingestionState, null, 2));
  } catch (error) {
    logger.warn('Could not save progress:', error.message);
  }
}

/**
 * Reset ingestion state
 */
export async function resetIngestionState() {
  ingestionState = {
    isRunning: false,
    totalFiles: 0,
    processedFiles: 0,
    currentFile: '',
    startTime: null,
    errors: [],
    successRate: 0,
    embeddingProgress: 0,
    lastUpdated: new Date().toISOString()
  };
  
  try {
    await fs.unlink(PROGRESS_FILE);
  } catch (error) {
    // File doesn't exist, that's fine
  }
}
