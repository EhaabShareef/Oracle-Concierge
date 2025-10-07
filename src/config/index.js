import 'dotenv/config';

function buildOracleConnectString() {
  const host = process.env.ORACLE_HOST;
  const port = Number(process.env.ORACLE_PORT || 1521);
  const serviceName = process.env.ORACLE_SERVICE_NAME;
  const sid = process.env.ORACLE_SID;
  
  if (!host) {
    throw new Error('ORACLE_HOST is required');
  }
  
  if (!serviceName && !sid) {
    throw new Error('Either ORACLE_SERVICE_NAME or ORACLE_SID is required');
  }
  
  // Prefer SERVICE_NAME if both are provided
  const identifier = serviceName || sid;
  
  return `${host}:${port}/${identifier}`;
}

export const cfg = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 8080),

  oracle: {
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    host: process.env.ORACLE_HOST,
    port: Number(process.env.ORACLE_PORT || 1521),
    serviceName: process.env.ORACLE_SERVICE_NAME,
    sid: process.env.ORACLE_SID,
    connectString: buildOracleConnectString(),
    poolMin: Number(process.env.ORACLE_POOL_MIN || 1),
    poolMax: Number(process.env.ORACLE_POOL_MAX || 8),
    callTimeout: Number(process.env.ORACLE_CALL_TIMEOUT_MS || 15000),
    maxRows: Number(process.env.ORACLE_MAX_ROWS || 2000),
  },

  mysql: {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  },

  postgres: {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT || 5432),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DATABASE,
    ssl: process.env.POSTGRES_SSL === 'true',
  },

  // Database type selection
  database: {
    type: process.env.DATABASE_TYPE || 'mysql', // 'mysql' or 'postgres'
  },

  limits: {
    defaultLimit: Number(process.env.DEFAULT_LIMIT || 200),
    maxLimit: Number(process.env.MAX_LIMIT || 2000),
  }
};
