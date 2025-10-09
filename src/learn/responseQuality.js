import { models } from '../orm/models.js';
import { logger } from '../server/app.js';

/**
 * Response Quality Assessment System
 * Automatically evaluates LLM responses without manual feedback
 */

/**
 * Assess the quality of an LLM response
 */
export async function assessResponseQuality({
  queryId,
  userQuery,
  llmResponse,
  toolResults = [],
  executionTime = 0,
  sessionId = null
}) {
  try {
    const metrics = {
      // Execution Success
      executionSuccess: calculateExecutionSuccess(toolResults),
      
      // Result Relevance
      resultRelevance: calculateResultRelevance(toolResults),
      
      // Response Clarity
      responseClarity: calculateResponseClarity(llmResponse),
      
      // Response Length Appropriateness
      lengthScore: calculateLengthScore(userQuery, llmResponse),
      
      // Technical Level Appropriateness
      technicalLevel: calculateTechnicalLevel(userQuery, llmResponse),
      
      // Business Context Usage
      businessContext: calculateBusinessContext(llmResponse),
      
      // Overall Quality Score (weighted average)
      overallScore: 0
    };

    // Calculate weighted overall score
    metrics.overallScore = (
      metrics.executionSuccess * 0.30 +
      metrics.resultRelevance * 0.25 +
      metrics.responseClarity * 0.20 +
      metrics.lengthScore * 0.10 +
      metrics.technicalLevel * 0.10 +
      metrics.businessContext * 0.05
    );

    // Store quality metrics
    await storeQualityMetrics({
      queryId,
      sessionId,
      userQuery,
      llmResponse,
      metrics,
      timestamp: new Date()
    });

    // Flag for improvement if quality is low
    if (metrics.overallScore < 0.6) {
      await flagForImprovement({
        queryId,
        userQuery,
        llmResponse,
        metrics,
        reason: identifyIssues(metrics)
      });
    }

    logger.debug('Response Quality:', {
      queryId,
      overallScore: metrics.overallScore.toFixed(2),
      issues: metrics.overallScore < 0.6 ? identifyIssues(metrics) : 'none'
    });

    return metrics;

  } catch (error) {
    logger.error('Error assessing response quality:', error);
    return null;
  }
}

/**
 * Calculate execution success score
 */
function calculateExecutionSuccess(toolResults) {
  if (!toolResults || toolResults.length === 0) return 0.5; // Neutral if no tools used

  const successfulTools = toolResults.filter(tr => tr.success).length;
  const totalTools = toolResults.length;

  return successfulTools / totalTools;
}

/**
 * Calculate result relevance score
 */
function calculateResultRelevance(toolResults) {
  const executeResult = toolResults.find(tr => tr.tool === 'executeSQL');
  
  if (!executeResult) return 0.5; // Neutral if no execution

  if (!executeResult.success) return 0.0; // Failed execution

  const rowCount = executeResult.result?.rowCount || 0;

  // Score based on result count
  if (rowCount === 0) return 0.3; // No results (might be correct, but often not ideal)
  if (rowCount > 0 && rowCount <= 100) return 1.0; // Good result count
  if (rowCount > 100 && rowCount <= 1000) return 0.8; // Large but manageable
  if (rowCount > 1000) return 0.5; // Very large (might need refinement)

  return 0.5;
}

/**
 * Calculate response clarity score
 */
function calculateResponseClarity(response) {
  if (!response) return 0;

  let score = 1.0;

  // Check for common clarity issues
  const clarityIssues = [
    /based on the (?:schema|database|analysis)/i,
    /let me (?:analyze|search|query)/i,
    /i (?:can|will) help you/i,
    /(?:first|initially), (?:let me|i will)/i,
    /in order to/i,
    /it (?:appears|seems) that/i
  ];

  clarityIssues.forEach(pattern => {
    if (pattern.test(response)) {
      score -= 0.1;
    }
  });

  // Penalize overly long responses for simple queries
  const sentences = response.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > 5) {
    score -= 0.2;
  }

  // Reward direct answers (starts with data or clear statement)
  if (/^(?:I found|There (?:are|is)|No |Yes |The |Here)/i.test(response.trim())) {
    score += 0.1;
  }

  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate length appropriateness score
 */
function calculateLengthScore(query, response) {
  if (!response) return 0;

  const queryWords = query.trim().split(/\s+/).length;
  const responseWords = response.trim().split(/\s+/).length;

  // Simple queries should get short responses
  if (queryWords <= 10) {
    if (responseWords <= 50) return 1.0;
    if (responseWords <= 100) return 0.7;
    if (responseWords <= 150) return 0.4;
    return 0.2;
  }

  // Complex queries can have longer responses
  if (queryWords > 10) {
    if (responseWords <= 100) return 1.0;
    if (responseWords <= 200) return 0.8;
    if (responseWords <= 300) return 0.5;
    return 0.3;
  }

  return 0.5;
}

/**
 * Calculate technical level appropriateness
 */
function calculateTechnicalLevel(query, response) {
  if (!response) return 0;

  let score = 1.0;

  // Check if query explicitly asks for technical details
  const technicalRequest = /(?:sql|query|schema|table|column|join|where|select)/i.test(query);

  // Count technical terms in response
  const technicalTerms = [
    /\b(?:SELECT|FROM|WHERE|JOIN|GROUP BY|ORDER BY|HAVING)\b/g,
    /\b(?:table|column|row|schema|database|query)\b/gi,
    /\b(?:VARCHAR|INTEGER|TIMESTAMP|BIGINT|BOOLEAN)\b/g,
    /\b(?:LEFT JOIN|INNER JOIN|OUTER JOIN)\b/gi
  ];

  let technicalCount = 0;
  technicalTerms.forEach(pattern => {
    const matches = response.match(pattern);
    if (matches) technicalCount += matches.length;
  });

  const responseWords = response.split(/\s+/).length;
  const technicalRatio = technicalCount / responseWords;

  // If technical details were requested, higher ratio is good
  if (technicalRequest) {
    if (technicalRatio > 0.1) return 1.0;
    if (technicalRatio > 0.05) return 0.7;
    return 0.5;
  }

  // If NOT requested, lower ratio is better
  if (technicalRatio < 0.05) return 1.0;
  if (technicalRatio < 0.10) return 0.7;
  if (technicalRatio < 0.15) return 0.4;
  return 0.2;
}

/**
 * Calculate business context usage
 */
function calculateBusinessContext(response) {
  if (!response) return 0;

  // Count business terms (hotel industry)
  const businessTerms = [
    /\b(?:guest|guests|customer|customers)\b/gi,
    /\b(?:reservation|reservations|booking|bookings)\b/gi,
    /\b(?:room|rooms|suite|suites)\b/gi,
    /\b(?:check-in|check-out|arrival|departure)\b/gi,
    /\b(?:hotel|property|resort)\b/gi,
    /\b(?:payment|charge|folio)\b/gi
  ];

  let businessCount = 0;
  businessTerms.forEach(pattern => {
    const matches = response.match(pattern);
    if (matches) businessCount += matches.length;
  });

  const responseWords = response.split(/\s+/).length;
  const businessRatio = businessCount / responseWords;

  // Higher business term usage is better
  if (businessRatio > 0.10) return 1.0;
  if (businessRatio > 0.05) return 0.8;
  if (businessRatio > 0.02) return 0.6;
  return 0.4;
}

/**
 * Store quality metrics in database
 */
async function storeQualityMetrics(data) {
  try {
    // Store in a new quality_metrics table (will need to create migration)
    // For now, log to console and could store in chat_logs as JSON
    logger.info('Quality Metrics:', {
      queryId: data.queryId,
      overallScore: data.metrics.overallScore.toFixed(2),
      breakdown: {
        execution: data.metrics.executionSuccess.toFixed(2),
        relevance: data.metrics.resultRelevance.toFixed(2),
        clarity: data.metrics.responseClarity.toFixed(2),
        length: data.metrics.lengthScore.toFixed(2),
        technical: data.metrics.technicalLevel.toFixed(2),
        business: data.metrics.businessContext.toFixed(2)
      }
    });

    // TODO: Store in database table
    // await models.QualityMetrics.create({
    //   query_id: data.queryId,
    //   session_id: data.sessionId,
    //   overall_score: data.metrics.overallScore,
    //   execution_success: data.metrics.executionSuccess,
    //   result_relevance: data.metrics.resultRelevance,
    //   response_clarity: data.metrics.responseClarity,
    //   length_score: data.metrics.lengthScore,
    //   technical_level: data.metrics.technicalLevel,
    //   business_context: data.metrics.businessContext,
    //   timestamp: data.timestamp
    // });

  } catch (error) {
    logger.error('Error storing quality metrics:', error);
  }
}

/**
 * Flag low-quality responses for improvement
 */
async function flagForImprovement(data) {
  try {
    logger.warn('Response flagged for improvement:', {
      queryId: data.queryId,
      reason: data.reason,
      query: data.userQuery.substring(0, 100),
      response: data.llmResponse.substring(0, 100)
    });

    // TODO: Store in improvement queue
    // await models.ImprovementQueue.create({
    //   query_id: data.queryId,
    //   user_query: data.userQuery,
    //   llm_response: data.llmResponse,
    //   quality_score: data.metrics.overallScore,
    //   issues: data.reason,
    //   status: 'pending',
    //   created_at: new Date()
    // });

  } catch (error) {
    logger.error('Error flagging for improvement:', error);
  }
}

/**
 * Identify specific issues with response
 */
function identifyIssues(metrics) {
  const issues = [];

  if (metrics.executionSuccess < 0.5) issues.push('execution_failed');
  if (metrics.resultRelevance < 0.5) issues.push('irrelevant_results');
  if (metrics.responseClarity < 0.6) issues.push('unclear_response');
  if (metrics.lengthScore < 0.5) issues.push('inappropriate_length');
  if (metrics.technicalLevel < 0.5) issues.push('wrong_technical_level');
  if (metrics.businessContext < 0.5) issues.push('missing_business_context');

  return issues.join(', ');
}

/**
 * Get quality trends over time
 */
export async function getQualityTrends(days = 7) {
  try {
    // TODO: Query quality_metrics table for trends
    // const trends = await models.QualityMetrics.getTrends(days);
    
    // For now, return placeholder
    return {
      averageScore: 0.75,
      trend: 'improving',
      totalResponses: 0,
      lowQualityCount: 0
    };

  } catch (error) {
    logger.error('Error getting quality trends:', error);
    return null;
  }
}

/**
 * Get improvement suggestions based on quality data
 */
export async function getImprovementSuggestions() {
  try {
    // TODO: Analyze flagged responses and generate suggestions
    
    return {
      suggestions: [
        'Reduce response length for simple queries',
        'Use more business terminology',
        'Avoid technical jargon unless requested'
      ],
      priority: 'medium'
    };

  } catch (error) {
    logger.error('Error getting improvement suggestions:', error);
    return null;
  }
}

export default {
  assessResponseQuality,
  getQualityTrends,
  getImprovementSuggestions
};
