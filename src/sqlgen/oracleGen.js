import { cfg } from '../config/index.js';
import { AST_TYPES } from '../ast/astTypes.js';

const opMap = { 
  eq: '=', 
  like: 'LIKE', 
  in: 'IN', 
  gte: '>=', 
  lte: '<=',
  gt: '>',
  lt: '<',
  neq: '!='
};

export function astToSQL(ast) {
  const binds = {};
  let p = 1;

  const q = [];
  
  // SELECT clause
  if (ast.select.length === 0) {
    throw new Error('SELECT clause cannot be empty');
  }
  
  const select = ast.select.map(s => s.expr).join(', ');
  q.push(`SELECT ${select}`);

  // FROM clause
  if (ast.from.length === 0) {
    throw new Error('FROM clause cannot be empty');
  }
  
  const from = ast.from.map(f => `${f.tableId} ${f.alias}`).join(', ');
  q.push(`FROM ${from}`);

  // JOIN clauses
  for (const j of ast.joins || []) {
    const joinType = j.type.toUpperCase();
    q.push(`${joinType} JOIN ${j.rightTableId} ${j.alias} ON ${j.left} = ${j.right}`);
  }

  // WHERE clause
  if (ast.where?.length > 0) {
    const parts = ast.where.map(w => {
      if (w.right?.type === 'param') {
        const key = `p${p++}`;
        binds[key] = w.right.value;
        
        // Handle special operators
        if (w.op === 'like') {
          return `${w.left} LIKE :${key} ESCAPE '\\'`;
        } else if (w.op === 'in') {
          // Handle IN operator with multiple values
          const values = Array.isArray(w.right.value) ? w.right.value : [w.right.value];
          const inKeys = values.map(() => `:${key}_${values.indexOf(w.right.value)}`).join(', ');
          return `${w.left} IN (${inKeys})`;
        }
        
        return `${w.left} ${opMap[w.op]} :${key}`;
      }
      
      // Literal values (should be avoided for security)
      return `${w.left} ${opMap[w.op]} ${w.right}`;
    });
    
    q.push('WHERE ' + parts.join(' AND '));
  }

  // GROUP BY clause
  if (ast.groupBy?.length > 0) {
    q.push('GROUP BY ' + ast.groupBy.join(', '));
  }

  // ORDER BY clause
  if (ast.orderBy?.length > 0) {
    const orderParts = ast.orderBy.map(o => `${o.expr} ${o.dir.toUpperCase()}`);
    q.push('ORDER BY ' + orderParts.join(', '));
  }

  // LIMIT clause (Oracle uses FETCH FIRST)
  const limit = ast.limit ?? cfg.limits.defaultLimit;
  q.push(`FETCH FIRST ${limit} ROWS ONLY`);

  return { sql: q.join('\n'), binds };
}

export function generateColumnsQuery(tableId) {
  return {
    sql: `
      SELECT c.COLUMN_NAME, c.DATA_TYPE, c.NULLABLE, c.DATA_DEFAULT, c.COLUMN_ID,
             cm.COMMENTS as COLUMN_COMMENT
      FROM ALL_TAB_COLUMNS c
      LEFT JOIN ALL_COL_COMMENTS cm 
        ON cm.OWNER = c.OWNER 
        AND cm.TABLE_NAME = c.TABLE_NAME 
        AND cm.COLUMN_NAME = c.COLUMN_NAME
      WHERE c.OWNER = :owner 
        AND c.TABLE_NAME = :table_name
      ORDER BY c.COLUMN_ID
    `,
    binds: {
      owner: tableId.split('.')[0],
      table_name: tableId.split('.')[1]
    }
  };
}

export function generateTablesQuery() {
  return {
    sql: `
      SELECT t.TABLE_NAME, t.OWNER, 
             c.COMMENTS as TABLE_COMMENT,
             (SELECT COUNT(*) FROM ALL_TAB_COLUMNS tc 
              WHERE tc.OWNER = t.OWNER AND tc.TABLE_NAME = t.TABLE_NAME) as COLUMN_COUNT
      FROM ALL_TABLES t
      LEFT JOIN ALL_TAB_COMMENTS c 
        ON c.OWNER = t.OWNER AND c.TABLE_NAME = t.TABLE_NAME
      WHERE t.OWNER NOT IN ('SYS','SYSTEM')
      ORDER BY t.OWNER, t.TABLE_NAME
    `,
    binds: {}
  };
}

export function generateTableByColumnQuery(columnName) {
  return {
    sql: `
      SELECT DISTINCT t.OWNER, t.TABLE_NAME, c.COLUMN_NAME,
             cm.COMMENTS as COLUMN_COMMENT,
             tc.COMMENTS as TABLE_COMMENT
      FROM ALL_TAB_COLUMNS c
      JOIN ALL_TABLES t ON t.OWNER = c.OWNER AND t.TABLE_NAME = c.TABLE_NAME
      LEFT JOIN ALL_COL_COMMENTS cm 
        ON cm.OWNER = c.OWNER 
        AND cm.TABLE_NAME = c.TABLE_NAME 
        AND cm.COLUMN_NAME = c.COLUMN_NAME
      LEFT JOIN ALL_TAB_COMMENTS tc 
        ON tc.OWNER = t.OWNER AND tc.TABLE_NAME = t.TABLE_NAME
      WHERE UPPER(c.COLUMN_NAME) LIKE UPPER(:column_name)
        AND t.OWNER NOT IN ('SYS','SYSTEM')
      ORDER BY t.OWNER, t.TABLE_NAME, c.COLUMN_NAME
    `,
    binds: { column_name: `%${columnName}%` }
  };
}

export function validateSQL(sql) {
  // Basic SQL validation - ensure it's a SELECT query
  const trimmed = sql.trim();
  const upper = trimmed.toUpperCase();
  
  if (!upper.startsWith('SELECT')) {
    throw new Error('Only SELECT queries are allowed');
  }
  
  // Check for dangerous keywords
  const dangerousKeywords = ['DROP', 'DELETE', 'INSERT', 'UPDATE', 'ALTER', 'CREATE', 'TRUNCATE'];
  for (const keyword of dangerousKeywords) {
    // Match whole keyword tokens only (avoid substrings in identifiers like INSERTION_DATE)
    const re = new RegExp(`\\b${keyword}\\b`, 'i');
    if (re.test(trimmed)) {
      throw new Error(`Dangerous keyword '${keyword}' not allowed`);
    }
  }
  
  return true;
}
