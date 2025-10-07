import { cfg } from '../config/index.js';
import { query, withConnection } from '../db/database.js';

/**
 * Simple ORM for Query Concierge
 * Provides basic CRUD operations and migration support
 */

class SimpleORM {
  constructor() {
    this.dbType = cfg.database.type;
  }

  /**
   * Execute raw SQL query
   */
  async query(sql, params = []) {
    return await query(sql, params);
  }

  /**
   * Execute query within a transaction
   */
  async withTransaction(fn) {
    return await withConnection(async (conn) => {
      try {
        await conn.query('BEGIN');
        const result = await fn(conn);
        await conn.query('COMMIT');
        return result;
      } catch (error) {
        await conn.query('ROLLBACK');
        throw error;
      }
    });
  }

  /**
   * Create a new record
   */
  async create(table, data) {
    const columns = Object.keys(data);
    const values = Object.values(data);
    const placeholders = this.generatePlaceholders(values.length);
    
    const sql = `
      INSERT INTO ${table} (${columns.join(', ')})
      VALUES (${placeholders.join(', ')})
      RETURNING *
    `;
    
    const [rows] = await query(sql, values);
    return rows[0];
  }

  /**
   * Find records by conditions
   */
  async find(table, conditions = {}, options = {}) {
    const { where, orderBy, limit, offset } = options;
    let sql = `SELECT * FROM ${table}`;
    const params = [];
    let paramCount = 0;

    // Build WHERE clause
    if (where && Object.keys(where).length > 0) {
      const whereClause = Object.entries(where)
        .map(([key, value]) => {
          paramCount++;
          return `${key} = $${paramCount}`;
        })
        .join(' AND ');
      sql += ` WHERE ${whereClause}`;
      params.push(...Object.values(where));
    }

    // Add ORDER BY
    if (orderBy) {
      sql += ` ORDER BY ${orderBy}`;
    }

    // Add LIMIT and OFFSET
    if (limit) {
      sql += ` LIMIT $${++paramCount}`;
      params.push(limit);
    }

    if (offset) {
      sql += ` OFFSET $${++paramCount}`;
      params.push(offset);
    }

    const [rows] = await query(sql, params);
    return rows;
  }

  /**
   * Find a single record
   */
  async findOne(table, conditions = {}, options = {}) {
    const rows = await this.find(table, conditions, { ...options, limit: 1 });
    return rows[0] || null;
  }

  /**
   * Find by ID
   */
  async findById(table, id) {
    return await this.findOne(table, { id });
  }

  /**
   * Update records
   */
  async update(table, conditions, data) {
    const updateColumns = Object.keys(data);
    const updateValues = Object.values(data);
    const whereColumns = Object.keys(conditions);
    const whereValues = Object.values(conditions);

    let paramCount = 0;
    const setClause = updateColumns
      .map(col => `${col} = $${++paramCount}`)
      .join(', ');
    
    const whereClause = whereColumns
      .map(col => `${col} = $${++paramCount}`)
      .join(' AND ');

    const sql = `
      UPDATE ${table}
      SET ${setClause}
      WHERE ${whereClause}
      RETURNING *
    `;

    const params = [...updateValues, ...whereValues];
    const [rows] = await query(sql, params);
    return rows;
  }

  /**
   * Update by ID
   */
  async updateById(table, id, data) {
    return await this.update(table, { id }, data);
  }

  /**
   * Delete records
   */
  async delete(table, conditions) {
    const whereColumns = Object.keys(conditions);
    const whereValues = Object.values(conditions);

    const whereClause = whereColumns
      .map((col, index) => `${col} = $${index + 1}`)
      .join(' AND ');

    const sql = `DELETE FROM ${table} WHERE ${whereClause} RETURNING *`;
    const [rows] = await query(sql, whereValues);
    return rows;
  }

  /**
   * Delete by ID
   */
  async deleteById(table, id) {
    return await this.delete(table, { id });
  }

  /**
   * Count records
   */
  async count(table, conditions = {}) {
    const whereColumns = Object.keys(conditions);
    const whereValues = Object.values(conditions);
    let sql = `SELECT COUNT(*) as count FROM ${table}`;

    if (whereColumns.length > 0) {
      const whereClause = whereColumns
        .map((col, index) => `${col} = $${index + 1}`)
        .join(' AND ');
      sql += ` WHERE ${whereClause}`;
    }

    const [rows] = await query(sql, whereValues);
    return parseInt(rows[0].count);
  }

  /**
   * Check if record exists
   */
  async exists(table, conditions) {
    const count = await this.count(table, conditions);
    return count > 0;
  }

  /**
   * Upsert (insert or update)
   */
  async upsert(table, data, conflictColumns = ['id']) {
    const columns = Object.keys(data);
    const values = Object.values(data);
    const placeholders = this.generatePlaceholders(values.length);
    
    const conflictClause = conflictColumns.join(', ');
    const updateClause = columns
      .filter(col => !conflictColumns.includes(col))
      .map(col => `${col} = EXCLUDED.${col}`)
      .join(', ');

    let sql = `
      INSERT INTO ${table} (${columns.join(', ')})
      VALUES (${placeholders.join(', ')})
    `;

    if (updateClause) {
      sql += ` ON CONFLICT (${conflictClause}) DO UPDATE SET ${updateClause}`;
    }

    sql += ' RETURNING *';
    
    const [rows] = await query(sql, values);
    return rows[0];
  }

  /**
   * Generate parameter placeholders based on database type
   */
  generatePlaceholders(count) {
    if (this.dbType === 'postgres') {
      return Array.from({ length: count }, (_, i) => `$${i + 1}`);
    } else {
      return Array.from({ length: count }, () => '?');
    }
  }

  /**
   * Create table if not exists
   */
  async createTable(tableName, schema) {
    const sql = this.buildCreateTableSQL(tableName, schema);
    await query(sql);
  }

  /**
   * Drop table if exists
   */
  async dropTable(tableName) {
    await query(`DROP TABLE IF EXISTS ${tableName}`);
  }

  /**
   * Check if table exists
   */
  async tableExists(tableName) {
    if (this.dbType === 'postgres') {
      const [rows] = await query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_name = $1
        ) as exists
      `, [tableName]);
      return rows[0].exists;
    } else {
      const [rows] = await query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_name = ?
      `, [tableName]);
      return rows[0].count > 0;
    }
  }

  /**
   * Build CREATE TABLE SQL
   */
  buildCreateTableSQL(tableName, schema) {
    const columns = schema.columns.map(col => {
      let columnDef = `${col.name} ${col.type}`;
      
      if (col.primaryKey) columnDef += ' PRIMARY KEY';
      if (col.autoIncrement) {
        if (this.dbType === 'postgres') {
          columnDef = columnDef.replace(/INTEGER/, 'SERIAL');
        } else {
          columnDef += ' AUTO_INCREMENT';
        }
      }
      if (!col.nullable) columnDef += ' NOT NULL';
      if (col.default !== undefined) columnDef += ` DEFAULT ${col.default}`;
      if (col.unique) columnDef += ' UNIQUE';
      
      return columnDef;
    }).join(', ');

    const constraints = schema.constraints || [];
    const constraintDefs = constraints.map(constraint => {
      if (constraint.type === 'foreign_key') {
        return `FOREIGN KEY (${constraint.column}) REFERENCES ${constraint.references}`;
      }
      if (constraint.type === 'check') {
        return `CHECK (${constraint.condition})`;
      }
      if (constraint.type === 'unique') {
        return `UNIQUE (${constraint.columns.join(', ')})`;
      }
      return '';
    }).filter(Boolean);

    const allDefinitions = [columns, ...constraintDefs].join(', ');
    return `CREATE TABLE IF NOT EXISTS ${tableName} (${allDefinitions})`;
  }

  /**
   * Create indexes
   */
  async createIndex(tableName, indexName, columns, unique = false) {
    const uniqueClause = unique ? 'UNIQUE ' : '';
    const columnsStr = Array.isArray(columns) ? columns.join(', ') : columns;
    const sql = `CREATE ${uniqueClause}INDEX IF NOT EXISTS ${indexName} ON ${tableName} (${columnsStr})`;
    await query(sql);
  }
}

// Export singleton instance
export const orm = new SimpleORM();
export default orm;
