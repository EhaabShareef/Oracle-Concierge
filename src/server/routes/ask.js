import { detectIntent } from '../../nlp/intent.js';
import { buildAst } from '../../ast/buildAst.js';
import { astToSQL, validateSQL } from '../../sqlgen/oracleGen.js';
import { withOra } from '../../db/oracle.js';
import { logChat } from '../../learn/learningRepo.js';
import { passiveLearnFromAst } from '../../learn/learningService.js';
import { cfg } from '../../config/index.js';

export default function askRoute(router) {
  router.post('/ask', async (req, res) => {
    const userText = String(req.body.question || req.body.text || '').trim();
    if (!userText) {
      return res.status(400).json({ error: 'question is required' });
    }

    const started = Date.now();
    let chatLogId = null;
    
    try {
      // Step 1: Detect intent
      const intent = detectIntent(userText);
      
      // Step 2: Build AST
      const ast = await buildAst(userText, intent);
      
      // Step 3: Execute query based on intent
      let result;
      let rowCount = 0;
      let sql = '';
      let binds = {};
      
      if (intent.kind === 'find_table') {
        // Special handling for listing tables
        result = { rows: await getAvailableTables() };
        rowCount = result.rows.length;
      } else if (intent.kind === 'find_columns') {
        // Special handling for listing columns
        result = { rows: await getTableColumns(ast.from[0].tableId) };
        rowCount = result.rows.length;
      } else if (intent.kind === 'find_by_column') {
        // Special handling for finding tables by column
        result = { rows: await getTablesByColumn(userText, intent.column) };
        rowCount = result.rows.length;
      } else {
        // Generate SQL for regular queries
        const sqlResult = astToSQL(ast);
        sql = sqlResult.sql;
        binds = sqlResult.binds;
        
        // Validate SQL
        validateSQL(sql);
        
        // Execute regular SQL query
        result = await withOra(conn =>
          conn.execute(sql, binds, { 
            outFormat: 4002, 
            maxRows: cfg.oracle.maxRows 
          })
        );
        rowCount = result.rows.length;
      }

      const ms = Date.now() - started;
      
      // Step 6: Log the interaction
      chatLogId = await logChat({
        userText, 
        intent: intent.kind, 
        ast, 
        sqlPreview: sql, 
        oracleMs: ms, 
        rowCount
      });

      // Step 7: Learn from successful interaction
      await passiveLearnFromAst(userText, ast);

      // Step 8: Return response
      res.json({
        chatLogId,
        response: generateResponse(intent, result.rows, rowCount, ast._explain),
        intent: intent.kind,
        sql, 
        binds,
        rows: result.rows,
        rowCount,
        oracleMs: ms
      });
      
    } catch (e) {
      const ms = Date.now() - started;
      
      // Log error
      try {
        chatLogId = await logChat({ 
          userText, 
          intent: 'error', 
          ast: null, 
          sqlPreview: null, 
          oracleMs: ms, 
          rowCount: 0 
        });
      } catch (logError) {
        console.error('Failed to log error:', logError);
      }
      
      res.status(400).json({ 
        error: e.message || String(e),
        message: `Sorry, I encountered an error: ${e.message || String(e)}`,
        chatLogId
      });
    }
  });
}

async function getAvailableTables() {
  const { generateTablesQuery } = await import('../../sqlgen/oracleGen.js');
  const { sql, binds } = generateTablesQuery();
  
  const result = await withOra(conn =>
    conn.execute(sql, binds, { outFormat: 4002 })
  );
  
  return result.rows.map(row => ({
    owner: row.OWNER,
    table_name: row.TABLE_NAME,
    table_comment: row.TABLE_COMMENT,
    column_count: row.COLUMN_COUNT
  }));
}

async function getTableColumns(tableId) {
  const { generateColumnsQuery } = await import('../../sqlgen/oracleGen.js');
  const { sql, binds } = generateColumnsQuery(tableId);
  
  const result = await withOra(conn =>
    conn.execute(sql, binds, { outFormat: 4002 })
  );
  
  return result.rows.map(row => ({
    column_name: row.COLUMN_NAME,
    data_type: row.DATA_TYPE,
    nullable: row.NULLABLE,
    data_default: row.DATA_DEFAULT,
    column_id: row.COLUMN_ID,
    column_comment: row.COLUMN_COMMENT
  }));
}

async function getTablesByColumn(userText, columnName) {
  const { generateTableByColumnQuery } = await import('../../sqlgen/oracleGen.js');
  const { sql, binds } = generateTableByColumnQuery(columnName);
  
  const result = await withOra(conn =>
    conn.execute(sql, binds, { outFormat: 4002 })
  );
  
  return result.rows.map(row => ({
    owner: row.OWNER,
    table_name: row.TABLE_NAME,
    column_name: row.COLUMN_NAME,
    column_comment: row.COLUMN_COMMENT,
    table_comment: row.TABLE_COMMENT
  }));
}

function generateResponse(intent, rows, rowCount, explain) {
  switch (intent.kind) {
    case 'find_table':
      if (rowCount === 0) {
        return "I couldn't find any tables matching your criteria.";
      }
      return `I found ${rowCount} table(s) in the OPERA schema:\n\n` + 
        rows.map(table => 
          `• ${table.owner}.${table.table_name}${table.table_comment ? ` - ${table.table_comment}` : ''}`
        ).join('\n');
      
    case 'find_columns':
      if (rowCount === 0) {
        return "I couldn't find any columns for that table.";
      }
      return `Here are the ${rowCount} column(s) in this table:\n\n` +
        rows.map(col => 
          `• ${col.column_name} (${col.data_type})${col.nullable === 'Y' ? ' - nullable' : ' - not null'}${col.column_comment ? ` - ${col.column_comment}` : ''}`
        ).join('\n');
      
    case 'find_by_column':
      if (rowCount === 0) {
        return "I couldn't find any tables containing that column.";
      }
      return `I found ${rowCount} table(s) containing that column:\n\n` +
        rows.map(table => 
          `• ${table.owner}.${table.table_name}.${table.column_name}${table.column_comment ? ` - ${table.column_comment}` : ''}`
        ).join('\n');
      
    case 'run_select':
      if (rowCount === 0) {
        return "The query executed successfully but returned no results.";
      }
      return `Query executed successfully! Found ${rowCount} row(s).\n\nHere are the results:\n\n` +
        rows.slice(0, 10).map(row => 
          Object.entries(row).map(([key, value]) => `${key}: ${value}`).join(', ')
        ).join('\n') +
        (rowCount > 10 ? `\n\n... and ${rowCount - 10} more rows` : '');
      
    case 'describe_rel':
      return `Here's what I found about the relationships:\n\n${explain || 'No specific relationship information available.'}`;
      
    default:
      return `I processed your request and found ${rowCount} result(s). ${explain || ''}`;
  }
}
