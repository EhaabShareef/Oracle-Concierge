import fs from 'node:fs/promises';
import path from 'node:path';
import { loadCacheToMemory, getTableById, getColumnsByTable, findRelationshipsForTable } from '../cache/cacheService.js';
import { models } from '../orm/models.js';
import { cfg } from '../config/index.js';

/**
 * Get priority emoji for table documentation
 */
function getPriorityEmoji(priority) {
  switch (priority) {
    case 1: return '🔴'; // Critical
    case 2: return '🟡'; // High
    case 3: return '⚪'; // Normal
    case 4: return '🔵'; // Low
    case 5: return '⚫'; // Archive
    default: return '⚪';
  }
}

/**
 * Get column importance emoji
 */
function getColumnImportanceEmoji(importance) {
  switch (importance) {
    case 1: return '🔴'; // Critical
    case 2: return '🟡'; // High
    case 3: return '⚪'; // Normal
    case 4: return '🔵'; // Low
    default: return '⚪';
  }
}

/**
 * Get priority level name
 */
function getPriorityLevelName(priority) {
  switch (priority) {
    case 1: return 'Critical';
    case 2: return 'High';
    case 3: return 'Normal';
    case 4: return 'Low';
    case 5: return 'Archive';
    default: return 'Normal';
  }
}

const OUTPUT_DIR = path.resolve(cfg.rag.corpusDir);

/**
 * Build corpus of markdown documentation from cached schema metadata
 * This creates structured documentation that can be used for RAG or LLM context
 */
export async function buildCorpus() {
  console.log('🔍 Loading cache to memory...');
  await loadCacheToMemory();
  
  console.log('📁 Creating output directory:', OUTPUT_DIR);
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  console.log('📊 Fetching tables from cache...');
  const tables = await models.TablesCache.getAllTables();
  
  console.log(`📝 Generating documentation for ${tables.length} tables...`);
  
  let processedCount = 0;
  let errorCount = 0;

  for (const table of tables) {
    try {
      await generateTableDocumentation(table);
      processedCount++;
      
      if (processedCount % 100 === 0) {
        console.log(`   Processed ${processedCount}/${tables.length} tables...`);
      }
    } catch (error) {
      console.error(`   Error processing table ${table.id}:`, error.message);
      errorCount++;
    }
  }

  // Generate summary documentation
  await generateSummaryDocumentation(tables);

  console.log(`✅ Corpus generation complete!`);
  console.log(`   📊 Tables processed: ${processedCount}`);
  console.log(`   ❌ Errors: ${errorCount}`);
  console.log(`   📁 Output directory: ${OUTPUT_DIR}`);
}

/**
 * Generate markdown documentation for a single table
 */
async function generateTableDocumentation(table) {
  const columns = getColumnsByTable(table.id);
  const relationships = findRelationshipsForTable(table.id);
  const synonyms = await models.Synonyms.findByTarget('table', table.id);
  
  // Get column synonyms
  const columnSynonyms = await models.Synonyms.findByTarget('column', null);
  const tableColumnSynonyms = columnSynonyms.filter(s => 
    columns.some(col => col.id === s.target_id)
  );

  const markdown = [];
  
  // Table header with priority indicator
  const priorityEmoji = getPriorityEmoji(table.priority);
  markdown.push(`# ${priorityEmoji} ${table.owner}.${table.table_name}`);
  markdown.push('');
  
  // Table description and business context
  if (table.table_comment) {
    markdown.push(`> **Description**: ${table.table_comment}`);
  }
  if (table.business_context) {
    markdown.push(`> **Business Context**: ${table.business_context}`);
  }
  if (table.operational_importance) {
    markdown.push(`> **⭐ Operational Importance**: This is a core operational table`);
  }
  markdown.push('');
  
  // Table metadata
  markdown.push('## Table Information');
  markdown.push(`- **Owner**: ${table.owner}`);
  markdown.push(`- **Table Name**: ${table.table_name}`);
  markdown.push(`- **Priority Level**: ${getPriorityEmoji(table.priority)} ${getPriorityLevelName(table.priority)}`);
  markdown.push(`- **Operational Importance**: ${table.operational_importance ? '⭐ Yes' : 'No'}`);
  markdown.push(`- **Row Count**: ${table.row_count ? table.row_count.toLocaleString() : 'Unknown'}`);
  markdown.push(`- **Usage Frequency**: ${table.usage_frequency || 0} references`);
  markdown.push(`- **Last Seen**: ${new Date(table.last_seen_at).toISOString()}`);
  markdown.push('');

  // Columns section with enhanced information
  if (columns.length > 0) {
    markdown.push('## Columns');
    markdown.push('');
    
    // Sort columns by importance (critical first)
    const sortedColumns = columns.sort((a, b) => (a.column_importance || 3) - (b.column_importance || 3));
    
    markdown.push('| Importance | Column Name | Data Type | Nullable | Default | Comment | Business Purpose |');
    markdown.push('|------------|-------------|-----------|----------|---------|---------|------------------|');
    
    for (const col of sortedColumns) {
      const columnSyns = tableColumnSynonyms
        .filter(s => s.target_id === col.id)
        .map(s => s.alias);
      
      const synonymsText = columnSyns.length > 0 ? ` (synonyms: ${columnSyns.join(', ')})` : '';
      const comment = col.column_comment ? col.column_comment : '';
      const businessPurpose = col.business_purpose ? col.business_purpose : '';
      const importance = getColumnImportanceEmoji(col.column_importance || 3);
      
      markdown.push(`| ${importance} | \`${col.column_name}\` | ${col.data_type} | ${col.nullable ? 'Yes' : 'No'} | ${col.column_default || ''} | ${comment}${synonymsText} | ${businessPurpose} |`);
    }
    markdown.push('');
  }

  // Synonyms section
  if (synonyms.length > 0) {
    markdown.push('## Known Synonyms');
    markdown.push('');
    for (const syn of synonyms) {
      markdown.push(`- **${syn.alias}** (weight: ${syn.weight})`);
    }
    markdown.push('');
  }

  // Relationships section
  if (relationships.length > 0) {
    markdown.push('## Relationships');
    markdown.push('');
    markdown.push('| Type | Left Table | Left Column | Right Table | Right Column | Source | Confidence |');
    markdown.push('|------|------------|-------------|-------------|--------------|--------|------------|');
    
    for (const rel of relationships) {
      markdown.push(`| Relationship | ${rel.left_table_id} | ${rel.left_column} | ${rel.right_table_id} | ${rel.right_column} | ${rel.source} | ${rel.confidence} |`);
    }
    markdown.push('');
  }

  // Business context section
  markdown.push('## Business Context');
  markdown.push('');
  
  // Determine business domain based on table name
  const domain = inferBusinessDomain(table.table_name);
  markdown.push(`- **Domain**: ${domain}`);
  
  // Add domain-specific insights
  const insights = generateDomainInsights(table, columns, domain);
  if (insights.length > 0) {
    markdown.push('- **Insights**:');
    insights.forEach(insight => markdown.push(`  - ${insight}`));
  }
  
  markdown.push('');
  
  // Usage patterns section
  markdown.push('## Usage Patterns');
  markdown.push('');
  markdown.push('This table is commonly used for:');
  
  const usagePatterns = generateUsagePatterns(table, columns, relationships);
  usagePatterns.forEach(pattern => markdown.push(`- ${pattern}`));
  
  markdown.push('');

  // Write to file
  const filename = `${table.id.replace(/\./g, '__')}.md`;
  const filepath = path.join(OUTPUT_DIR, filename);
  await fs.writeFile(filepath, markdown.join('\n'), 'utf8');
}

/**
 * Generate summary documentation
 */
async function generateSummaryDocumentation(tables) {
  const markdown = [];
  
  markdown.push('# OPERA Database Schema Overview');
  markdown.push('');
  markdown.push(`Generated on: ${new Date().toISOString()}`);
  markdown.push(`Total tables: ${tables.length}`);
  markdown.push('');

  // Group tables by owner
  const tablesByOwner = tables.reduce((acc, table) => {
    if (!acc[table.owner]) acc[table.owner] = [];
    acc[table.owner].push(table);
    return acc;
  }, {});

  markdown.push('## Schema Overview');
  markdown.push('');
  
  for (const [owner, ownerTables] of Object.entries(tablesByOwner)) {
    markdown.push(`### ${owner} (${ownerTables.length} tables)`);
    markdown.push('');
    
    // Sort tables by name
    ownerTables.sort((a, b) => a.table_name.localeCompare(b.table_name));
    
    for (const table of ownerTables) {
      const rowCount = table.row_count ? table.row_count.toLocaleString() : 'Unknown';
      markdown.push(`- [${table.table_name}](./${table.id.replace(/\./g, '__')}.md) (${rowCount} rows)`);
    }
    markdown.push('');
  }

  // Domain analysis
  markdown.push('## Domain Analysis');
  markdown.push('');
  
  const domainStats = analyzeDomains(tables);
  for (const [domain, stats] of Object.entries(domainStats)) {
    markdown.push(`### ${domain}`);
    markdown.push(`- Tables: ${stats.count}`);
    markdown.push(`- Total rows: ${stats.totalRows.toLocaleString()}`);
    markdown.push(`- Key tables: ${stats.keyTables.join(', ')}`);
    markdown.push('');
  }

  // Write summary file
  const summaryPath = path.join(OUTPUT_DIR, 'README.md');
  await fs.writeFile(summaryPath, markdown.join('\n'), 'utf8');
}

/**
 * Infer business domain from table name
 */
function inferBusinessDomain(tableName) {
  const name = tableName.toLowerCase();
  
  if (name.includes('guest') || name.includes('customer') || name.includes('member')) {
    return 'Guest Management';
  }
  if (name.includes('reservation') || name.includes('booking') || name.includes('resv')) {
    return 'Reservation Management';
  }
  if (name.includes('room') || name.includes('accommodation')) {
    return 'Room Management';
  }
  if (name.includes('folio') || name.includes('payment') || name.includes('billing')) {
    return 'Financial Management';
  }
  if (name.includes('rate') || name.includes('pricing') || name.includes('package')) {
    return 'Rate Management';
  }
  if (name.includes('event') || name.includes('function') || name.includes('meeting')) {
    return 'Event Management';
  }
  if (name.includes('inventory') || name.includes('item') || name.includes('product')) {
    return 'Inventory Management';
  }
  if (name.includes('employee') || name.includes('staff') || name.includes('user')) {
    return 'Human Resources';
  }
  if (name.includes('report') || name.includes('analytics') || name.includes('stat')) {
    return 'Reporting & Analytics';
  }
  
  return 'General Operations';
}

/**
 * Generate domain-specific insights
 */
function generateDomainInsights(table, columns, domain) {
  const insights = [];
  
  switch (domain) {
    case 'Guest Management':
      if (columns.some(c => c.column_name.includes('NAME'))) {
        insights.push('Contains guest personal information');
      }
      if (columns.some(c => c.column_name.includes('EMAIL'))) {
        insights.push('Includes contact information');
      }
      break;
      
    case 'Reservation Management':
      if (columns.some(c => c.column_name.includes('ARRIVAL') || c.column_name.includes('DEPARTURE'))) {
        insights.push('Tracks stay dates and duration');
      }
      if (columns.some(c => c.column_name.includes('STATUS'))) {
        insights.push('Manages reservation lifecycle');
      }
      break;
      
    case 'Financial Management':
      if (columns.some(c => c.column_name.includes('AMOUNT'))) {
        insights.push('Contains monetary transactions');
      }
      if (columns.some(c => c.column_name.includes('PAYMENT'))) {
        insights.push('Handles payment processing');
      }
      break;
  }
  
  return insights;
}

/**
 * Generate usage patterns
 */
function generateUsagePatterns(table, columns, relationships) {
  const patterns = [];
  
  // Based on table name patterns
  const tableName = table.table_name.toLowerCase();
  
  if (tableName.includes('guest')) {
    patterns.push('Guest information retrieval and management');
    patterns.push('Customer relationship management');
  }
  
  if (tableName.includes('reservation')) {
    patterns.push('Booking management and tracking');
    patterns.push('Stay duration analysis');
  }
  
  if (tableName.includes('room')) {
    patterns.push('Room availability and status tracking');
    patterns.push('Housekeeping management');
  }
  
  if (tableName.includes('folio')) {
    patterns.push('Financial transaction tracking');
    patterns.push('Billing and payment processing');
  }
  
  // Based on relationships
  if (relationships.length > 0) {
    patterns.push('Joins with related operational tables');
  }
  
  // Based on column patterns
  if (columns.some(c => c.column_name.includes('DATE') || c.column_name.includes('TIME'))) {
    patterns.push('Temporal data analysis and reporting');
  }
  
  if (columns.some(c => c.column_name.includes('STATUS'))) {
    patterns.push('Status tracking and workflow management');
  }
  
  return patterns.length > 0 ? patterns : ['General data operations'];
}

/**
 * Analyze tables by domain
 */
function analyzeDomains(tables) {
  const domainStats = {};
  
  for (const table of tables) {
    const domain = inferBusinessDomain(table.table_name);
    
    if (!domainStats[domain]) {
      domainStats[domain] = {
        count: 0,
        totalRows: 0,
        keyTables: []
      };
    }
    
    domainStats[domain].count++;
    domainStats[domain].totalRows += table.row_count || 0;
    
    // Identify key tables (those with high row counts)
    if (table.row_count && table.row_count > 10000) {
      domainStats[domain].keyTables.push(table.table_name);
    }
  }
  
  // Limit key tables to top 5 per domain
  for (const domain in domainStats) {
    domainStats[domain].keyTables = domainStats[domain].keyTables.slice(0, 5);
  }
  
  return domainStats;
}

// CLI execution
if (import.meta.url === `file://${process.argv[1]}`) {
  buildCorpus().catch(err => {
    console.error('❌ Failed to build corpus:', err);
    process.exit(1);
  });
}
