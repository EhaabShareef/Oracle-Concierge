import { orm } from './index.js';

/**
 * Base Model class
 */
export class BaseModel {
  constructor(tableName) {
    this.tableName = tableName;
    this.orm = orm;
  }

  async create(data) {
    return await this.orm.create(this.tableName, data);
  }

  async find(conditions = {}, options = {}) {
    return await this.orm.find(this.tableName, conditions, options);
  }

  async findOne(conditions = {}, options = {}) {
    return await this.orm.findOne(this.tableName, conditions, options);
  }

  async findById(id) {
    return await this.orm.findById(this.tableName, id);
  }

  async update(conditions, data) {
    return await this.orm.update(this.tableName, conditions, data);
  }

  async updateById(id, data) {
    return await this.orm.updateById(this.tableName, id, data);
  }

  async delete(conditions) {
    return await this.orm.delete(this.tableName, conditions);
  }

  async deleteById(id) {
    return await this.orm.deleteById(this.tableName, id);
  }

  async count(conditions = {}) {
    return await this.orm.count(this.tableName, conditions);
  }

  async exists(conditions) {
    return await this.orm.exists(this.tableName, conditions);
  }

  async upsert(data, conflictColumns = ['id']) {
    return await this.orm.upsert(this.tableName, data, conflictColumns);
  }
}

/**
 * Tables Cache Model
 */
export class TablesCache extends BaseModel {
  constructor() {
    super('tables_cache');
  }

  async findByOwner(owner) {
    return await this.find({ owner });
  }

  async findByTableName(tableName) {
    return await this.findOne({ table_name: tableName });
  }

  async searchByName(name) {
    const [rows] = await this.orm.query(
      'SELECT * FROM tables_cache WHERE table_name LIKE $1 OR table_comment LIKE $2',
      [`%${name}%`, `%${name}%`]
    );
    return rows;
  }

  async upsertTable(owner, tableName, tableComment = null, priority = null, operationalImportance = null, businessContext = null) {
    const id = `${owner}.${tableName}`;
    return await this.upsert({
      id,
      owner,
      table_name: tableName,
      table_comment: tableComment,
      priority: priority || 3, // Default to Normal priority
      operational_importance: operationalImportance || false,
      business_context: businessContext,
      last_seen_at: new Date()
    }, ['id']);
  }

  async getAllTables() {
    return await this.find({}, { orderBy: 'table_name ASC' });
  }
}

/**
 * Columns Cache Model
 */
export class ColumnsCache extends BaseModel {
  constructor() {
    super('columns_cache');
  }

  async findByTableId(tableId) {
    return await this.find({ table_id: tableId }, { orderBy: 'column_name ASC' });
  }

  async findByColumnName(columnName) {
    return await this.find({ column_name: columnName });
  }

  async searchByName(name, tableId = null) {
    let sql = 'SELECT * FROM columns_cache WHERE column_name LIKE $1 OR column_comment LIKE $2';
    let params = [`%${name}%`, `%${name}%`];
    
    if (tableId) {
      sql += ' AND table_id = $3';
      params.push(tableId);
    }
    
    const [rows] = await this.orm.query(sql, params);
    return rows;
  }

  async upsertColumn(owner, tableName, columnName, dataType, nullable, columnComment = null, columnImportance = null, businessPurpose = null, usageContext = null) {
    const tableId = `${owner}.${tableName}`;
    const id = `${owner}.${tableName}.${columnName}`;
    
    return await this.upsert({
      id,
      table_id: tableId,
      column_name: columnName,
      data_type: dataType,
      nullable: nullable,
      column_comment: columnComment,
      column_importance: columnImportance || 3, // Default to Normal importance
      business_purpose: businessPurpose,
      usage_context: usageContext
    }, ['id']);
  }

  async getColumnsByTable(tableId) {
    return await this.findByTableId(tableId);
  }
}

/**
 * Relationships Model
 */
export class Relationships extends BaseModel {
  constructor() {
    super('relationships');
  }

  async findByTable(tableId) {
    if (this.orm.dbType === 'postgres') {
      const [rows] = await this.orm.query(
        'SELECT * FROM relationships WHERE left_table_id = $1 OR right_table_id = $2',
        [tableId, tableId]
      );
      return rows;
    } else {
      const [rows] = await this.orm.query(
        'SELECT * FROM relationships WHERE left_table_id = ? OR right_table_id = ?',
        [tableId, tableId]
      );
      return rows;
    }
  }

  async findByTables(leftTableId, rightTableId) {
    if (this.orm.dbType === 'postgres') {
      const [rows] = await this.orm.query(
        'SELECT * FROM relationships WHERE (left_table_id = $1 AND right_table_id = $2) OR (left_table_id = $3 AND right_table_id = $4)',
        [leftTableId, rightTableId, rightTableId, leftTableId]
      );
      return rows;
    } else {
      const [rows] = await this.orm.query(
        'SELECT * FROM relationships WHERE (left_table_id = ? AND right_table_id = ?) OR (left_table_id = ? AND right_table_id = ?)',
        [leftTableId, rightTableId, rightTableId, leftTableId]
      );
      return rows;
    }
  }

  async createRelationship(leftTableId, rightTableId, leftColumn, rightColumn, source = 'constraint', confidence = 0.9) {
    return await this.upsert({
      left_table_id: leftTableId,
      right_table_id: rightTableId,
      left_column: leftColumn,
      right_column: rightColumn,
      source,
      confidence
    }, ['left_table_id', 'right_table_id', 'left_column', 'right_column']);
  }

  async getAllRelationships() {
    return await this.find({}, { orderBy: 'confidence DESC' });
  }
}

/**
 * Synonyms Model
 */
export class Synonyms extends BaseModel {
  constructor() {
    super('synonyms');
  }

  async findByTarget(targetKind, targetId) {
    return await this.find({ target_kind: targetKind, target_id: targetId }, { orderBy: 'weight DESC' });
  }

  async findByAlias(alias) {
    return await this.find({ alias });
  }

  async upsertSynonym(targetKind, targetId, alias, weight = 1.0) {
    return await this.upsert({
      target_kind: targetKind,
      target_id: targetId,
      alias,
      weight
    }, ['target_kind', 'target_id', 'alias']);
  }

  async getTableSynonyms() {
    return await this.find({ target_kind: 'table' }, { orderBy: 'weight DESC' });
  }

  async getColumnSynonyms() {
    return await this.find({ target_kind: 'column' }, { orderBy: 'weight DESC' });
  }

  async getAllSynonyms() {
    return await this.find({}, { orderBy: 'target_kind, target_id, weight DESC' });
  }
}

/**
 * Query Templates Model
 */
export class QueryTemplates extends BaseModel {
  constructor() {
    super('query_templates');
  }

  async findByTemplateName(templateName) {
    return await this.findOne({ template_name: templateName });
  }

  async upsertTemplate(templateName, astJson) {
    return await this.upsert({
      template_name: templateName,
      ast_json: astJson
    }, ['template_name']);
  }

  async getAllTemplates() {
    return await this.find({}, { orderBy: 'template_name ASC' });
  }
}

/**
 * Chat Logs Model
 */
export class ChatLogs extends BaseModel {
  constructor() {
    super('chat_logs');
  }

  async findByIntent(intent) {
    return await this.find({ intent }, { orderBy: 'ts DESC' });
  }


  async getPopularQueries(limit = 10) {
    const [rows] = await this.orm.query(`
      SELECT user_text, intent, COUNT(*) as frequency, 
             AVG(oracle_ms) as avg_ms, AVG(row_count) as avg_rows
      FROM chat_logs 
      WHERE intent != 'error'
      GROUP BY user_text, intent
      ORDER BY frequency DESC, avg_ms ASC
      LIMIT $1
    `, [limit]);
    return rows;
  }

  async createChatLog(userText, intent, ast = null, sqlPreview = null, oracleMs = null, rowCount = null) {
    return await this.create({
      user_text: userText,
      intent,
      ast_json: ast ? JSON.stringify(ast) : null,
      sql_preview: sqlPreview,
      oracle_ms: oracleMs,
      row_count: rowCount
    });
  }
}

/**
 * Feedback Model
 */
export class Feedback extends BaseModel {
  constructor() {
    super('feedback');
  }

  async findByChatLogId(chatLogId) {
    return await this.find({ chat_log_id: chatLogId });
  }

  async findByVerdict(verdict) {
    return await this.find({ verdict }, { orderBy: 'id DESC' });
  }

  async createFeedback(chatLogId, targetId = null, verdict, suggestedAlias = null) {
    return await this.create({
      chat_log_id: chatLogId,
      target_id: targetId,
      verdict,
      suggested_alias: suggestedAlias
    });
  }

  async getFeedbackStats() {
    const [rows] = await this.orm.query(`
      SELECT 
        verdict,
        COUNT(*) as count,
        AVG(CASE WHEN suggested_alias IS NOT NULL THEN 1 ELSE 0 END) as has_suggestion_ratio
      FROM feedback 
      GROUP BY verdict
    `);
    return rows;
  }
}

// Export model instances
export const TablesCacheModel = new TablesCache();
export const ColumnsCacheModel = new ColumnsCache();
export const RelationshipsModel = new Relationships();
export const SynonymsModel = new Synonyms();
export const QueryTemplatesModel = new QueryTemplates();
export const ChatLogsModel = new ChatLogs();
export const FeedbackModel = new Feedback();

// Export all models
export const models = {
  TablesCache: TablesCacheModel,
  ColumnsCache: ColumnsCacheModel,
  Relationships: RelationshipsModel,
  Synonyms: SynonymsModel,
  QueryTemplates: QueryTemplatesModel,
  ChatLogs: ChatLogsModel,
  Feedback: FeedbackModel
};
