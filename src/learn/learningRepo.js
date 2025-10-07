import { models } from '../orm/models.js';

export async function logChat({ userText, intent, ast, sqlPreview, oracleMs, rowCount }) {
  const result = await models.ChatLogs.createChatLog(userText, intent, ast, sqlPreview, oracleMs, rowCount);
  return result.id;
}

export async function upsertSynonym({ targetKind, targetId, alias, weight = 1.0 }) {
  const existing = await models.Synonyms.findOne({
    target_kind: targetKind,
    target_id: targetId,
    alias
  });

  if (existing) {
    const newWeight = Math.min(existing.weight + weight, 5.0);
    await models.Synonyms.updateById(existing.id, { weight: newWeight });
  } else {
    // Use snake_case column names matching schema
    await models.Synonyms.create({ target_kind: targetKind, target_id: targetId, alias, weight });
  }
}

export async function saveFeedback({ chatLogId, targetId, verdict, suggestedAlias }) {
  await models.Feedback.createFeedback(chatLogId, targetId, verdict, suggestedAlias);
}

export async function getChatLog(chatLogId) {
  return await models.ChatLogs.findById(chatLogId);
}

export async function getSynonymsForTarget(targetKind, targetId) {
  return await models.Synonyms.findByTarget(targetKind, targetId);
}

export async function getAllSynonyms() {
  return await models.Synonyms.getAllSynonyms();
}

export async function getFeedbackForChatLog(chatLogId) {
  return await models.Feedback.findByChatLogId(chatLogId);
}

export async function getPopularQueries(limit = 10) {
  return await models.ChatLogs.getPopularQueries(limit);
}

export async function getRecentQueries(limit = 20) {
  // Use raw query since ORM doesn't support $ne
  const [rows] = await models.ChatLogs.orm.query(
    'SELECT * FROM chat_logs WHERE intent != $1 ORDER BY ts DESC LIMIT $2', 
    ['error', limit]
  );
  return rows;
}

export async function getQueryTemplates() {
  return await models.QueryTemplates.getAllTemplates();
}

export async function saveQueryTemplate({ templateName, astJson }) {
  const result = await models.QueryTemplates.upsertTemplate(templateName, JSON.stringify(astJson));
  return result.id;
}

export async function getLearningStats() {
  const synonyms = await models.Synonyms.count();
  
  // Count non-error queries using raw query since ORM doesn't support $ne
  const [queryResult] = await models.ChatLogs.orm.query('SELECT COUNT(*) as count FROM chat_logs WHERE intent != $1', ['error']);
  const queries = parseInt(queryResult[0].count);
  
  const feedback = await models.Feedback.count();
  const templates = await models.QueryTemplates.count();
  
  return {
    totalQueries: queries,
    learnedSynonyms: synonyms,
    feedbackCount: feedback,
    accuracyRate: 0 // Will be calculated by feedback stats
  };
}

export async function getFeedbackStats() {
  try {
    const feedbackStats = await models.Feedback.getFeedbackStats();
    
    // Calculate accuracy rate
    const totalFeedback = feedbackStats.reduce((sum, stat) => sum + parseInt(stat.count), 0);
    const positiveFeedback = feedbackStats.find(stat => stat.verdict === 'up')?.count || 0;
    const accuracyRate = totalFeedback > 0 ? Math.round((positiveFeedback / totalFeedback) * 100) : 0;
    
    return {
      positive: positiveFeedback,
      negative: feedbackStats.find(stat => stat.verdict === 'down')?.count || 0,
      accuracyRate: accuracyRate
    };
  } catch (error) {
    console.error('Failed to get feedback stats:', error);
    return {
      positive: 0,
      negative: 0,
      accuracyRate: 0
    };
  }
}
