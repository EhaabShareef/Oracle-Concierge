/**
 * AST (Abstract Syntax Tree) types for Query Concierge
 * JSDoc type definitions for the query representation
 */

/**
 * @typedef {Object} ASTFromClause
 * @property {string} tableId - Full table identifier (OWNER.TABLE_NAME)
 * @property {string} alias - Table alias for the query
 */

/**
 * @typedef {Object} ASTSelectClause
 * @property {string} expr - Column expression (e.g., "t.COLUMN_NAME" or "t.*")
 * @property {string|null} alias - Column alias (null if no alias)
 */

/**
 * @typedef {Object} ASTJoinClause
 * @property {'inner'|'left'|'right'|'full'} type - Join type
 * @property {string} left - Left side of join condition (table.column)
 * @property {string} right - Right side of join condition (table.column)
 * @property {string} rightTableId - Right table identifier
 * @property {string} alias - Right table alias
 */

/**
 * @typedef {Object} ASTWhereCondition
 * @property {'eq'|'like'|'in'|'gte'|'lte'|'gt'|'lt'|'neq'} op - Comparison operator
 * @property {string} left - Left side (table.column)
 * @property {string|Object} right - Right side value or parameter object
 */

/**
 * @typedef {Object} ASTOrderByClause
 * @property {string} expr - Order by expression (table.column)
 * @property {'asc'|'desc'} dir - Sort direction
 */

/**
 * @typedef {Object} ASTParameter
 * @property {'param'} type - Parameter type identifier
 * @property {string} name - Parameter name
 * @property {any} value - Parameter value
 */

/**
 * @typedef {Object} ASTExplain
 * @property {string} chosenTable - Selected main table
 * @property {Object[]} candidates - Alternative table candidates with scores
 * @property {Object[]} [joinPath] - Join path explanation
 * @property {string[]} [warnings] - Any warnings or assumptions made
 */

/**
 * @typedef {Object} AST
 * @property {ASTFromClause[]} from - FROM clause tables
 * @property {ASTSelectClause[]} select - SELECT clause columns
 * @property {ASTJoinClause[]} joins - JOIN clauses
 * @property {ASTWhereCondition[]} where - WHERE conditions
 * @property {string[]} groupBy - GROUP BY columns
 * @property {ASTOrderByClause[]} orderBy - ORDER BY clauses
 * @property {number} limit - LIMIT/FETCH FIRST value
 * @property {ASTExplain} _explain - Explanation metadata
 */

/**
 * @typedef {Object} SQLResult
 * @property {string} sql - Generated SQL query
 * @property {Object} binds - Parameter bindings
 * @property {AST} ast - Original AST
 */

/**
 * @typedef {Object} Intent
 * @property {'find_table'|'find_columns'|'find_by_column'|'run_select'|'describe_rel'|'error'} kind - Intent type
 * @property {string} [table] - Extracted table name
 * @property {string} [column] - Extracted column name
 * @property {boolean} [wantsJoin] - Whether joins are requested
 * @property {boolean} [hasDateFilter] - Whether date filtering is present
 * @property {boolean} [wantsAggregation] - Whether aggregation is requested
 */

export const AST_TYPES = {
  // Intent types
  FIND_TABLE: 'find_table',
  FIND_COLUMNS: 'find_columns', 
  FIND_BY_COLUMN: 'find_by_column',
  RUN_SELECT: 'run_select',
  DESCRIBE_REL: 'describe_rel',
  ERROR: 'error',
  
  // Join types
  INNER_JOIN: 'inner',
  LEFT_JOIN: 'left',
  RIGHT_JOIN: 'right',
  FULL_JOIN: 'full',
  
  // Operator types
  EQUALS: 'eq',
  LIKE: 'like',
  IN: 'in',
  GREATER_THAN_EQUAL: 'gte',
  LESS_THAN_EQUAL: 'lte',
  GREATER_THAN: 'gt',
  LESS_THAN: 'lt',
  NOT_EQUALS: 'neq',
  
  // Sort directions
  ASCENDING: 'asc',
  DESCENDING: 'desc'
};
