import oracledb from 'oracledb';
import { cfg } from '../config/index.js';

let pool;

export async function getOraPool() {
  if (!pool) {
    pool = await oracledb.createPool({
      user: cfg.oracle.user,
      password: cfg.oracle.password,
      connectString: cfg.oracle.connectString,
      poolMin: cfg.oracle.poolMin,
      poolMax: cfg.oracle.poolMax,
    });
  }
  return pool;
}

export async function withOra(fn) {
  const p = await getOraPool();
  const conn = await p.getConnection();
  try {
    conn.callTimeout = cfg.oracle.callTimeout;
    return await fn(conn);
  } finally {
    await conn.close();
  }
}
