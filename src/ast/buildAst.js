import { resolveBestTable, resolveBestColumn, tableExists } from '../cache/cacheService.js';
import { cfg } from '../config/index.js';
import { extractTableName, extractColumnNames, extractFilters, extractOrderBy, extractLimit } from '../nlp/parseTokens.js';
import { resolveTable, resolveColumn } from '../search/resolver.js';
import { AST_TYPES } from './astTypes.js';

export async function buildAst(userText, intent) {
  console.log('buildAst called with userText:', userText, 'type:', typeof userText);
  console.log('buildAst called with intent:', intent);
  
  // Ensure userText is a string
  const textString = String(userText);
  const tokens = textString.toLowerCase();

  // Handle different intent types
  switch (intent.kind) {
    case AST_TYPES.FIND_COLUMNS:
      return buildColumnsAst(userText, intent);
    
    case AST_TYPES.FIND_BY_COLUMN:
      return buildFindByColumnAst(userText, intent);
    
    case AST_TYPES.FIND_TABLE:
      return buildListTablesAst();
    
    case AST_TYPES.RUN_SELECT:
    default:
      return buildSelectAst(userText, intent);
  }
}

async function buildColumnsAst(userText, intent) {
  const tableResult = resolveTable(intent.table || extractTableName(userText));
  
  if (!tableResult.success) {
    throw new Error(tableResult.error);
  }

  const table = tableResult.table;
  const alias = 't';
  
  /** @type {import('./astTypes.js').AST} */
  const ast = {
    from: [{ tableId: table.id, alias }],
    select: [], 
    joins: [], 
    where: [], 
    groupBy: [], 
    orderBy: [],
    limit: cfg.limits.defaultLimit,
    _explain: { 
      chosenTable: table.id, 
      candidates: tableResult.candidates.map(t => ({ id: t.id, score: t.score })),
      warnings: ['Returning column list for table']
    }
  };

  // For column listing, select all columns from the table
  ast.select.push({ expr: `${alias}.*`, alias: null });

  return ast;
}

async function buildFindByColumnAst(userText, intent) {
  const columnResult = resolveColumn(intent.column);
  
  if (!columnResult.success) {
    throw new Error(columnResult.error);
  }

  // Group by table and find the best match for each table
  const tablesByColumn = {};
  columnResult.candidates.forEach(candidate => {
    if (!tablesByColumn[candidate.table_id]) {
      tablesByColumn[candidate.table_id] = [];
    }
    tablesByColumn[candidate.table_id].push(candidate);
  });

  // Create a simple AST that lists the tables
  const ast = {
    from: [],
    select: [],
    joins: [],
    where: [],
    groupBy: [],
    orderBy: [],
    limit: cfg.limits.defaultLimit,
    _explain: {
      chosenTable: 'multiple',
      candidates: Object.keys(tablesByColumn).map(tableId => ({
        id: tableId,
        score: tablesByColumn[tableId][0].score
      })),
      warnings: ['Found multiple tables with matching columns']
    }
  };

  return ast;
}

async function buildListTablesAst() {
  const ast = {
    from: [],
    select: [],
    joins: [],
    where: [],
    groupBy: [],
    orderBy: [],
    limit: cfg.limits.defaultLimit,
    _explain: {
      chosenTable: 'all',
      candidates: [],
      warnings: ['Returning all available tables']
    }
  };

  return ast;
}

async function buildSelectAst(userText, intent) {
  // 1) Resolve main table
  let targetTableName = intent.table || extractTableName(userText) || userText;
  const tableResult = resolveTable(targetTableName);
  
  if (!tableResult.success) {
    throw new Error(tableResult.error);
  }
  
  const main = tableResult.table;
  const alias = 't';

  /** @type {import('./astTypes.js').AST} */
  const ast = {
    from: [{ tableId: main.id, alias }],
    select: [], 
    joins: [], 
    where: [], 
    groupBy: [], 
    orderBy: [],
    limit: cfg.limits.defaultLimit,
    _explain: { 
      chosenTable: main.id, 
      candidates: tableResult.candidates.map(t => ({ id: t.id, score: t.score }))
    }
  };

  // 2) Handle projections (SELECT columns)
  const requestedColumns = extractColumnNames(userText);
  
  if (requestedColumns.length > 0) {
    for (const colName of requestedColumns) {
      const colResult = resolveColumn(colName, main.id);
      if (colResult.success) {
        ast.select.push({ expr: `${alias}.${colResult.column.column_name}`, alias: null });
      }
    }
  }
  
  // Default columns if none specified
  if (ast.select.length === 0) {
    const defaultColumns = ['ID', 'STATUS', 'CREATED_AT', 'CREATEDON', 'CONFIRMATION_NO', 'NAME', 'TITLE'];
    for (const want of defaultColumns) {
      const colResult = resolveColumn(want, main.id);
      if (colResult.success) {
        ast.select.push({ expr: `${alias}.${colResult.column.column_name}`, alias: null });
      }
    }
    
    // Fallback to all columns if no common columns found
    if (ast.select.length === 0) {
      ast.select.push({ expr: `${alias}.*`, alias: null });
    }
  }

  // 3) Handle WHERE conditions
  const filters = extractFilters(userText);
  for (const filter of filters) {
    const colResult = resolveColumn(filter.column, main.id);
    if (colResult.success) {
      ast.where.push({
        op: filter.type,
        left: `${alias}.${colResult.column.column_name}`,
        right: { 
          type: 'param', 
          name: `p_${colResult.column.column_name}`, 
          value: filter.value 
        }
      });
    }
  }

  // 4) Handle ORDER BY
  const orderBy = extractOrderBy(userText);
  if (orderBy) {
    const colResult = resolveColumn(orderBy.column, main.id);
    if (colResult.success) {
      ast.orderBy.push({
        expr: `${alias}.${colResult.column.column_name}`,
        dir: orderBy.direction
      });
    }
  }

  // 5) Handle LIMIT
  const limit = extractLimit(userText);
  if (limit) {
    ast.limit = Math.min(limit, cfg.limits.maxLimit);
  }

  // 6) Handle date filters
  if (intent.hasDateFilter) {
    const dateColumns = ['CREATED_AT', 'UPDATED_AT', 'DATE_CREATED', 'MODIFIED_DATE', 'TIMESTAMP'];
    for (const dateCol of dateColumns) {
      const colResult = resolveColumn(dateCol, main.id);
      if (colResult.success) {
        // Add date filter from "since" patterns
        const sinceMatch = userText.match(/(since|from|after)\s+(\d{4}-\d{2}-\d{2})/i);
        if (sinceMatch) {
          ast.where.push({
            op: 'gte',
            left: `${alias}.${colResult.column.column_name}`,
            right: {
              type: 'param',
              name: `p_${colResult.column.column_name}_date`,
              value: sinceMatch[2]
            }
          });
        }
        break;
      }
    }
  }

  return ast;
}
