import pkg from 'pg';
const { Pool } = pkg;
import { cfg } from '../config/index.js';

let pool;

export async function getPostgresPool() {
  if (!pool) {
    pool = new Pool({
      host: cfg.postgres.host,
      port: cfg.postgres.port,
      user: cfg.postgres.user,
      password: cfg.postgres.password,
      database: cfg.postgres.database,
      ssl: cfg.postgres.ssl,
      max: 10, // Maximum number of clients in the pool
      idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
      connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
    });
  }
  return pool;
}

export async function withPostgres(fn) {
  const p = await getPostgresPool();
  const client = await p.connect();
  try {
    return await fn(client);
  } finally {
    client.release();
  }
}

// Query helper that works with both MySQL and PostgreSQL syntax
export async function query(text, params = []) {
  const p = await getPostgresPool();
  const client = await p.connect();
  try {
    const result = await client.query(text, params);
    return [result.rows, result.fields];
  } finally {
    client.release();
  }
}
