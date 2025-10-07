import { upsertSynonym, saveQueryTemplate, getQueryTemplates } from './learningRepo.js';
import { loadCacheToMemory } from '../cache/cacheService.js';

export async function passiveLearnFromAst(userText, ast) {
  if (!ast?.from?.[0]?.tableId) {
    return;
  }

  // Extract potential table aliases from user text
  const tableAliases = extractTableAliases(userText);
  
  // Add each alias with small weight for passive learning
  for (const alias of tableAliases) {
    if (alias && alias.length > 2) { // Avoid very short aliases
      await upsertSynonym({ 
        targetKind: 'table', 
        targetId: ast.from[0].tableId, 
        alias: alias.toLowerCase(), 
        weight: 0.05 
      });
    }
  }

  // Extract column aliases if columns were explicitly mentioned
  if (ast.select && ast.select.length > 0) {
    const columnAliases = extractColumnAliases(userText);
    for (const alias of columnAliases) {
      // Try to match with selected columns
      for (const selectClause of ast.select) {
        if (selectClause.expr.includes('.')) {
          const columnName = selectClause.expr.split('.')[1];
          const columnId = `${ast.from[0].tableId}.${columnName}`;
          
          await upsertSynonym({
            targetKind: 'column',
            targetId: columnId,
            alias: alias.toLowerCase(),
            weight: 0.03
          });
        }
      }
    }
  }

  // Refresh cache to include new synonyms
  await loadCacheToMemory();
}

export async function learnFromFeedback(feedback) {
  if (feedback.suggestedAlias && feedback.targetId) {
    const targetKind = feedback.targetId.split('.').length === 3 ? 'column' : 'table';
    
    await upsertSynonym({
      targetKind,
      targetId: feedback.targetId,
      alias: feedback.suggestedAlias.toLowerCase(),
      weight: feedback.verdict === 'up' ? 2.0 : 0.5 // Higher weight for positive feedback
    });

    await loadCacheToMemory();
  }
}

export async function mineQueryTemplates() {
  // Simple template mining based on AST structure patterns
  const templates = await getQueryTemplates();
  
  // This could be enhanced to analyze chat logs and extract common patterns
  // For now, we'll add some basic templates
  
  const basicTemplates = [
    {
      name: 'simple_select',
      ast: {
        from: [{ tableId: 'PLACEHOLDER_TABLE', alias: 't' }],
        select: [{ expr: 't.*', alias: null }],
        joins: [],
        where: [],
        groupBy: [],
        orderBy: [],
        limit: 200
      }
    },
    {
      name: 'filtered_select',
      ast: {
        from: [{ tableId: 'PLACEHOLDER_TABLE', alias: 't' }],
        select: [{ expr: 't.*', alias: null }],
        joins: [],
        where: [{ op: 'eq', left: 't.PLACEHOLDER_COLUMN', right: { type: 'param', name: 'p1', value: 'PLACEHOLDER_VALUE' } }],
        groupBy: [],
        orderBy: [],
        limit: 200
      }
    }
  ];

  for (const template of basicTemplates) {
    await saveQueryTemplate({
      templateName: template.name,
      astJson: template.ast
    });
  }
}

function extractTableAliases(userText) {
  const aliases = [];
  const text = userText.toLowerCase().trim();
  
  // Extract words that might be table names
  const words = text.split(/\s+/);
  
  // Look for common patterns
  const patterns = [
    /^(?:show|list|get|find|select)\s+([a-z_]+)/i,
    /(?:from|in|of)\s+([a-z_]+)/i,
    /^([a-z_]+)\s+(?:where|with|order|limit)/i
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      aliases.push(match[1]);
    }
  }
  
  // Also consider individual words as potential aliases
  words.forEach(word => {
    if (word.length > 3 && !isCommonWord(word)) {
      aliases.push(word);
    }
  });
  
  return [...new Set(aliases)]; // Remove duplicates
}

function extractColumnAliases(userText) {
  const aliases = [];
  const text = userText.toLowerCase().trim();
  
  // Extract potential column names from patterns like "where column=value"
  const patterns = [
    /(?:where|and|or)\s+([a-z_]+)\s*[=<>!]/i,
    /(?:order\s+by|group\s+by)\s+([a-z_]+)/i,
    /(?:select|show)\s+([a-z_,\s]+?)(?:\s+from|\s+where)/i
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      // Split comma-separated columns
      const columns = match[1].split(',').map(col => col.trim());
      aliases.push(...columns);
    }
  }
  
  return [...new Set(aliases)];
}

function isCommonWord(word) {
  const commonWords = [
    'the', 'and', 'or', 'where', 'from', 'select', 'show', 'list', 'get', 'find',
    'with', 'order', 'by', 'limit', 'group', 'having', 'join', 'on', 'as', 'in',
    'like', 'between', 'not', 'null', 'is', 'are', 'was', 'were', 'have', 'has'
  ];
  
  return commonWords.includes(word.toLowerCase());
}
