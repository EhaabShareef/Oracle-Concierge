import { logger } from '../server/app.js';
import { cfg } from '../config/index.js';
import { models } from '../orm/models.js';
import { buildCorpus } from '../training/buildCorpus.js';
import { embedCorpus } from '../training/embedCorpus.js';
import { refreshCorpusIndex } from '../rag/retrievalStructured.js';
import { loadCacheToMemory } from '../cache/cacheService.js';

/**
 * Nightly Trainer Service
 * Runs background training tasks to improve Query Concierge performance
 */
export class NightlyTrainer {
  constructor() {
    this.isRunning = false;
    this.lastRun = null;
    this.stats = {
      corpusBuilt: false,
      embeddingsGenerated: false,
      cacheRefreshed: false,
      errors: []
    };
  }

  /**
   * Run all nightly training tasks
   */
  async runTrainingCycle() {
    if (this.isRunning) {
      logger.warn('Nightly trainer already running, skipping cycle');
      return this.stats;
    }

    this.isRunning = true;
    this.stats = {
      corpusBuilt: false,
      embeddingsGenerated: false,
      cacheRefreshed: false,
      errors: [],
      startTime: new Date()
    };

    logger.info('🌙 Starting nightly training cycle...');

    try {
      // 1. Refresh database cache
      await this.refreshCache();
      
      // 2. Build corpus from updated cache
      await this.buildCorpus();
      
      // 3. Generate embeddings (if RAG enabled)
      if (cfg.rag.enabled) {
        await this.generateEmbeddings();
      }
      
      // 4. Refresh vector indexes
      await this.refreshIndexes();
      
      // 5. Analyze learning data
      await this.analyzeLearningData();
      
      this.lastRun = new Date();
      this.stats.endTime = new Date();
      this.stats.duration = this.stats.endTime - this.stats.startTime;
      
      logger.info(`✅ Nightly training cycle completed in ${this.stats.duration}ms`);
      
    } catch (error) {
      logger.error('❌ Nightly training cycle failed:', error);
      this.stats.errors.push(error.message);
    } finally {
      this.isRunning = false;
    }

    return this.stats;
  }

  /**
   * Refresh database cache with latest schema information
   */
  async refreshCache() {
    try {
      logger.info('🔄 Refreshing database cache...');
      
      // Reload cache to memory
      await loadCacheToMemory();
      
      this.stats.cacheRefreshed = true;
      logger.info('✅ Database cache refreshed successfully');
      
    } catch (error) {
      logger.error('❌ Failed to refresh cache:', error);
      this.stats.errors.push(`Cache refresh failed: ${error.message}`);
    }
  }

  /**
   * Build corpus from database schema
   */
  async buildCorpus() {
    try {
      logger.info('📚 Building corpus from database schema...');
      
      await buildCorpus();
      
      this.stats.corpusBuilt = true;
      logger.info('✅ Corpus built successfully');
      
    } catch (error) {
      logger.error('❌ Failed to build corpus:', error);
      this.stats.errors.push(`Corpus build failed: ${error.message}`);
    }
  }

  /**
   * Generate embeddings for corpus documents
   */
  async generateEmbeddings() {
    try {
      logger.info('🧠 Generating embeddings for corpus...');
      
      const result = await embedCorpus();
      
      if (result.processed > 0) {
        this.stats.embeddingsGenerated = true;
        this.stats.embeddingsProcessed = result.processed;
        this.stats.embeddingsErrors = result.errors;
        logger.info(`✅ Generated embeddings for ${result.processed} documents`);
      } else {
        logger.warn('⚠️ No embeddings generated');
      }
      
    } catch (error) {
      logger.error('❌ Failed to generate embeddings:', error);
      this.stats.errors.push(`Embedding generation failed: ${error.message}`);
    }
  }

  /**
   * Refresh vector indexes
   */
  async refreshIndexes() {
    try {
      if (!cfg.rag.enabled) {
        logger.debug('RAG disabled, skipping index refresh');
        return;
      }
      
      logger.info('🔍 Refreshing vector indexes...');
      
      const result = await refreshCorpusIndex();
      
      if (result.success) {
        logger.info('✅ Vector indexes refreshed successfully');
      } else {
        logger.warn(`⚠️ Index refresh: ${result.message}`);
      }
      
    } catch (error) {
      logger.error('❌ Failed to refresh indexes:', error);
      this.stats.errors.push(`Index refresh failed: ${error.message}`);
    }
  }

  /**
   * Analyze learning data and update weights
   */
  async analyzeLearningData() {
    try {
      logger.info('📊 Analyzing learning data...');
      
      // Get recent chat logs for analysis
      const recentLogs = await models.ChatLogs.getRecent(100); // Last 100 queries
      
      // Analyze query patterns
      const analysis = this.analyzeQueryPatterns(recentLogs);
      
      // Update synonym weights based on usage
      await this.updateSynonymWeights(analysis);
      
      // Update table affinity based on usage patterns
      await this.updateTableAffinity(analysis);
      
      this.stats.learningAnalyzed = true;
      this.stats.queriesAnalyzed = recentLogs.length;
      logger.info(`✅ Analyzed ${recentLogs.length} queries for learning insights`);
      
    } catch (error) {
      logger.error('❌ Failed to analyze learning data:', error);
      this.stats.errors.push(`Learning analysis failed: ${error.message}`);
    }
  }

  /**
   * Analyze query patterns from chat logs
   */
  analyzeQueryPatterns(logs) {
    const patterns = {
      intents: {},
      tables: {},
      columns: {},
      executionTimes: [],
      successRate: 0
    };

    for (const log of logs) {
      // Intent analysis
      if (log.intent) {
        patterns.intents[log.intent] = (patterns.intents[log.intent] || 0) + 1;
      }

      // Table usage analysis
      if (log.sqlPreview) {
        const tableMatches = log.sqlPreview.match(/FROM\s+(\w+\.?\w*)/gi) || [];
        for (const match of tableMatches) {
          const table = match.replace(/FROM\s+/i, '').trim();
          patterns.tables[table] = (patterns.tables[table] || 0) + 1;
        }
      }

      // Execution time analysis
      if (log.oracleMs) {
        patterns.executionTimes.push(log.oracleMs);
      }

      // Success rate
      if (log.oracleMs !== null) {
        patterns.successRate++;
      }
    }

    patterns.successRate = patterns.successRate / logs.length;
    patterns.avgExecutionTime = patterns.executionTimes.length > 0 
      ? patterns.executionTimes.reduce((a, b) => a + b, 0) / patterns.executionTimes.length 
      : 0;

    return patterns;
  }

  /**
   * Update synonym weights based on usage patterns
   */
  async updateSynonymWeights(analysis) {
    try {
      // This would typically update synonym weights based on successful queries
      // For now, we'll just log the analysis
      logger.debug('Synonym weight updates based on analysis:', {
        popularTables: Object.entries(analysis.tables)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 10),
        popularIntents: Object.entries(analysis.intents)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 5)
      });
      
    } catch (error) {
      logger.error('Failed to update synonym weights:', error);
    }
  }

  /**
   * Update table affinity based on usage patterns
   */
  async updateTableAffinity(analysis) {
    try {
      // This would typically update table relationship weights
      // For now, we'll just log the analysis
      logger.debug('Table affinity updates based on analysis:', {
        tableUsage: Object.keys(analysis.tables).length,
        avgExecutionTime: Math.round(analysis.avgExecutionTime),
        successRate: Math.round(analysis.successRate * 100) + '%'
      });
      
    } catch (error) {
      logger.error('Failed to update table affinity:', error);
    }
  }

  /**
   * Get training statistics
   */
  getStats() {
    return {
      ...this.stats,
      isRunning: this.isRunning,
      lastRun: this.lastRun
    };
  }

  /**
   * Schedule nightly training (would be called by a cron job)
   */
  static async scheduleTraining() {
    const trainer = new NightlyTrainer();
    
    // Run training cycle
    const stats = await trainer.runTrainingCycle();
    
    // Log summary
    logger.info('Nightly training summary:', {
      success: stats.errors.length === 0,
      duration: stats.duration ? `${stats.duration}ms` : 'unknown',
      errors: stats.errors.length,
      tasks: {
        cacheRefreshed: stats.cacheRefreshed,
        corpusBuilt: stats.corpusBuilt,
        embeddingsGenerated: stats.embeddingsGenerated,
        learningAnalyzed: stats.learningAnalyzed
      }
    });
    
    return stats;
  }
}

// CLI execution
if (import.meta.url === `file://${process.argv[1]}`) {
  NightlyTrainer.scheduleTraining().catch(err => {
    console.error('Nightly training failed:', err);
    process.exit(1);
  });
}
