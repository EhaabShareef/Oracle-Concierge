import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID, createHash as createCryptoHash } from 'node:crypto';

class EmbeddingTracker {
  constructor({ source = 'unknown', pipeline = 'embedding', meta = {}, runsDir }) {
    this.source = source;
    this.pipeline = pipeline;
    this.meta = meta;
    this.runsDir = runsDir;
    this.startTime = new Date();
    this.runId = `${this.startTime.toISOString().replace(/[-:]/g, '').split('.')[0]}-${EmbeddingTracker.safeUUID()}`;
    this.runPath = path.join(this.runsDir, this.runId);
    this.manifestPath = path.join(this.runPath, 'manifest.jsonl');
    this.summaryPath = path.join(this.runPath, 'summary.json');
    this.records = [];
    this.initialised = false;
  }

  static safeUUID() {
    if (typeof randomUUID === 'function') {
      return randomUUID();
    }
    return createCryptoHash('sha1')
      .update(`${process.pid}-${Date.now()}-${Math.random()}`)
      .digest('hex')
      .slice(0, 32);
  }

  async init() {
    if (this.initialised) return;
    await fs.mkdir(this.runPath, { recursive: true });
    const metadata = {
      runId: this.runId,
      source: this.source,
      pipeline: this.pipeline,
      meta: this.meta,
      startedAt: this.startTime.toISOString(),
    };
    await fs.writeFile(path.join(this.runPath, 'run.json'), JSON.stringify(metadata, null, 2), 'utf8');
    this.initialised = true;
  }

  async recordStage({ docId = null, chunkId = null, stage, status, durationMs = null, error = null, metadata = undefined }) {
    if (!stage || !status) {
      throw new Error('EmbeddingTracker.recordStage requires both stage and status');
    }
    await this.init();
    const timestamp = new Date();
    const record = {
      runId: this.runId,
      timestamp: timestamp.toISOString(),
      docId,
      chunkId,
      stage,
      status,
      durationMs,
      error,
      metadata,
    };
    this.records.push(record);
    await fs.appendFile(this.manifestPath, `${JSON.stringify(record)}\n`, 'utf8');
  }

  async finalize({ status = 'completed', error = null, meta = {} } = {}) {
    await this.init();
    const endTime = new Date();
    const documentMap = new Map();

    for (const record of this.records) {
      const documentKey = record.docId ?? 'unknown';
      if (!documentMap.has(documentKey)) {
        documentMap.set(documentKey, {
          docId: documentKey,
          chunkIds: new Set(),
          stages: {},
          failures: [],
          lastStage: null,
          lastStatus: null,
          metadata: {},
        });
      }
      const docEntry = documentMap.get(documentKey);
      if (record.chunkId) {
        docEntry.chunkIds.add(record.chunkId);
      }
      docEntry.stages[record.stage] = record.status;
      docEntry.lastStage = record.stage;
      docEntry.lastStatus = record.status;
      if (record.status === 'failed') {
        docEntry.failures.push({
          stage: record.stage,
          error: record.error,
          timestamp: record.timestamp,
        });
      }
      if (record.metadata && typeof record.metadata === 'object') {
        docEntry.metadata = { ...docEntry.metadata, ...record.metadata };
      }
    }

    const documents = Array.from(documentMap.values()).map((doc) => ({
      docId: doc.docId,
      chunkIds: Array.from(doc.chunkIds),
      stages: doc.stages,
      failureCount: doc.failures.length,
      failures: doc.failures,
      lastStage: doc.lastStage,
      lastStatus: doc.lastStatus,
      metadata: doc.metadata,
    }));

    const summary = {
      runId: this.runId,
      source: this.source,
      pipeline: this.pipeline,
      startedAt: this.startTime.toISOString(),
      finishedAt: endTime.toISOString(),
      durationMs: endTime.getTime() - this.startTime.getTime(),
      status,
      error,
      totalRecords: this.records.length,
      totalDocuments: documents.length,
      meta: { ...this.meta, ...meta },
      documents,
    };

    await fs.writeFile(this.summaryPath, JSON.stringify(summary, null, 2), 'utf8');
    return summary;
  }
}

const DEFAULT_RUNS_DIR = path.resolve('data', 'rag', 'runs');

export async function createEmbeddingTracker(options = {}) {
  const tracker = new EmbeddingTracker({
    ...options,
    runsDir: options.runsDir || DEFAULT_RUNS_DIR,
  });
  await tracker.init();
  return tracker;
}

export { EmbeddingTracker };
