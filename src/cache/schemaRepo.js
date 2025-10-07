import { query } from '../db/database.js';

export async function getTables() {
  const [rows] = await query('SELECT * FROM tables_cache ORDER BY table_name');
  return rows;
}

export async function getColumns(tableId = null) {
  let sql = 'SELECT * FROM columns_cache';
  let params = [];
  
  if (tableId) {
    sql += ' WHERE table_id = $1';
    params.push(tableId);
  }
  
  sql += ' ORDER BY column_name';
  const [rows] = await query(sql, params);
  return rows;
}

export async function getRelationships() {
  const [rows] = await query('SELECT * FROM relationships ORDER BY confidence DESC');
  return rows;
}

export async function getSynonyms(targetKind = null, targetId = null) {
  let sql = 'SELECT * FROM synonyms';
  let params = [];
  let paramCount = 0;
  
  if (targetKind) {
    sql += ' WHERE target_kind = $' + (++paramCount);
    params.push(targetKind);
  }
  
  if (targetId) {
    sql += targetKind ? ' AND target_id = $' + (++paramCount) : ' WHERE target_id = $' + (++paramCount);
    params.push(targetId);
  }
  
  sql += ' ORDER BY weight DESC';
  const [rows] = await query(sql, params);
  return rows;
}

export async function getTableById(id) {
  const [rows] = await query('SELECT * FROM tables_cache WHERE id = $1', [id]);
  return rows[0] || null;
}

export async function getColumnById(id) {
  const [rows] = await query('SELECT * FROM columns_cache WHERE id = $1', [id]);
  return rows[0] || null;
}

export async function searchTablesByName(name) {
  const [rows] = await query(
    'SELECT * FROM tables_cache WHERE table_name LIKE $1 OR table_comment LIKE $2',
    [`%${name}%`, `%${name}%`]
  );
  return rows;
}

export async function searchColumnsByName(name, tableId = null) {
  let sql = 'SELECT * FROM columns_cache WHERE column_name LIKE $1 OR column_comment LIKE $2';
  let params = [`%${name}%`, `%${name}%`];
  let paramCount = 2;
  
  if (tableId) {
    sql += ' AND table_id = $' + (++paramCount);
    params.push(tableId);
  }
  
  const [rows] = await query(sql, params);
  return rows;
}
