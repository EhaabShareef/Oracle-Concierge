import { my } from './mysql.js';
import { withPostgres, query as postgresQuery } from './postgres.js';
import { cfg } from '../config/index.js';

// Unified database interface
export async function query(text, params = []) {
  if (cfg.database.type === 'postgres') {
    return await postgresQuery(text, params);
  } else {
    return await my.query(text, params);
  }
}

export async function withConnection(fn) {
  if (cfg.database.type === 'postgres') {
    return await withPostgres(fn);
  } else {
    const conn = await my.getConnection();
    try {
      return await fn(conn);
    } finally {
      conn.release();
    }
  }
}

export async function beginTransaction() {
  if (cfg.database.type === 'postgres') {
    const client = await withPostgres(async (client) => {
      await client.query('BEGIN');
      return client;
    });
    return client;
  } else {
    const conn = await my.getConnection();
    await conn.beginTransaction();
    return conn;
  }
}

export async function commitTransaction(conn) {
  if (cfg.database.type === 'postgres') {
    await conn.query('COMMIT');
    conn.release();
  } else {
    await conn.commit();
    conn.release();
  }
}

export async function rollbackTransaction(conn) {
  if (cfg.database.type === 'postgres') {
    await conn.query('ROLLBACK');
    conn.release();
  } else {
    await conn.rollback();
    conn.release();
  }
}

// Get the appropriate database connection for direct access
export function getDb() {
  if (cfg.database.type === 'postgres') {
    return { query: postgresQuery, withConnection: withPostgres };
  } else {
    return { query: my.query.bind(my), withConnection: async (fn) => {
      const conn = await my.getConnection();
      try {
        return await fn(conn);
      } finally {
        conn.release();
      }
    }};
  }
}
