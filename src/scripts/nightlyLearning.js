import { mineQueryPatterns } from '../learn/patternMining.js';
import { learnRelationshipsFromQueries } from '../learn/relationshipLearning.js';
import { analyzeErrors } from '../learn/errorAnalysis.js';
import { validateSynonyms } from '../learn/businessTerms.js';
import { logger } from '../server/app.js';

/**
 * Nightly Learning Job
 * Runs background learning tasks to improve system intelligence
 */

export async function runNightlyLearning() {
  try {
    logger.info('🌙 Starting nightly learning job...');
    const startTime = Date.now();

    const results = {
      timestamp: new Date().toISOString(),
      tasks: []
    };

    // Task 1: Mine query patterns
    try {
      logger.info('📊 Mining query patterns...');
      const patternResult = await mineQueryPatterns(30);
      results.tasks.push({
        name: 'Pattern Mining',
        success: true,
        patternsFound: patternResult.patterns?.length || 0,
        queriesAnalyzed: patternResult.totalAnalyzed || 0
      });
      logger.info(`✅ Pattern mining complete: ${patternResult.patterns?.length || 0} patterns found`);
    } catch (error) {
      logger.error('❌ Pattern mining failed:', error);
      results.tasks.push({
        name: 'Pattern Mining',
        success: false,
        error: error.message
      });
    }

    // Task 2: Learn relationships
    try {
      logger.info('🔗 Learning table relationships...');
      const relResult = await learnRelationshipsFromQueries(30);
      results.tasks.push({
        name: 'Relationship Learning',
        success: true,
        relationshipsFound: relResult.relationships?.length || 0,
        queriesAnalyzed: relResult.totalQueries || 0
      });
      logger.info(`✅ Relationship learning complete: ${relResult.relationships?.length || 0} relationships discovered`);
    } catch (error) {
      logger.error('❌ Relationship learning failed:', error);
      results.tasks.push({
        name: 'Relationship Learning',
        success: false,
        error: error.message
      });
    }

    // Task 3: Analyze errors
    try {
      logger.info('🔍 Analyzing errors...');
      const errorResult = await analyzeErrors(7);
      results.tasks.push({
        name: 'Error Analysis',
        success: true,
        errorsAnalyzed: errorResult.totalErrors || 0,
        suggestionsGenerated: errorResult.suggestions?.length || 0
      });
      logger.info(`✅ Error analysis complete: ${errorResult.totalErrors || 0} errors analyzed`);
    } catch (error) {
      logger.error('❌ Error analysis failed:', error);
      results.tasks.push({
        name: 'Error Analysis',
        success: false,
        error: error.message
      });
    }

    // Task 4: Validate synonyms
    try {
      logger.info('🔤 Validating synonyms...');
      const validateResult = await validateSynonyms();
      results.tasks.push({
        name: 'Synonym Validation',
        success: true,
        synonymsRemoved: validateResult?.removed || 0,
        synonymsRemaining: validateResult?.remaining || 0
      });
      logger.info(`✅ Synonym validation complete: ${validateResult?.removed || 0} invalid synonyms removed`);
    } catch (error) {
      logger.error('❌ Synonym validation failed:', error);
      results.tasks.push({
        name: 'Synonym Validation',
        success: false,
        error: error.message
      });
    }

    const duration = Date.now() - startTime;
    results.duration = duration;

    logger.info(`🎉 Nightly learning job complete in ${(duration / 1000).toFixed(2)}s`);
    logger.info('Results:', results);

    return results;

  } catch (error) {
    logger.error('❌ Nightly learning job failed:', error);
    throw error;
  }
}

/**
 * Schedule nightly learning (run at 2 AM)
 */
export function scheduleNightlyLearning() {
  const now = new Date();
  const night = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1, // Tomorrow
    2, // 2 AM
    0,
    0
  );

  const msUntilNight = night.getTime() - now.getTime();

  logger.info(`📅 Nightly learning scheduled for ${night.toLocaleString()}`);

  setTimeout(() => {
    runNightlyLearning().catch(err => {
      logger.error('Nightly learning error:', err);
    });

    // Reschedule for next night
    scheduleNightlyLearning();
  }, msUntilNight);
}

// CLI execution
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  runNightlyLearning()
    .then(results => {
      console.log('✅ Nightly learning completed:', results);
      process.exit(0);
    })
    .catch(err => {
      console.error('❌ Nightly learning failed:', err);
      process.exit(1);
    });
}

export default {
  runNightlyLearning,
  scheduleNightlyLearning
};
