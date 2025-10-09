import fs from 'node:fs/promises';
import path from 'node:path';
import { loadCacheToMemory, getTableById, getColumnsByTable, findRelationshipsForTable } from '../cache/cacheService.js';
import { models } from '../orm/models.js';
import { cfg } from '../config/index.js';

/**
 * Structured Corpus Builder
 * 
 * This generates a hierarchical, organized corpus structure optimized for RAG:
 * - Organized by schema (OPERA, OXI, OPERABLOB, etc.)
 * - Within OPERA: organized by functional area and priority
 * - Clear separation between documentation and table schemas
 */

/**
 * Table categorization configuration
 */
const TABLE_CATEGORIES = {
  'profiles': {
    keywords: ['NAME', 'GUEST', 'CONTACT', 'ADDRESS', 'PHONE', 'EMAIL', 'PROFILE'],
    priority: 'core',
    folder: 'core/profiles'
  },
  'reservations': {
    keywords: ['RESERVATION', 'RESV_', 'ALLOTMENT', 'BOOKING', 'BLOCK_', 'WAITLIST'],
    priority: 'core',
    folder: 'core/reservations'
  },
  'financial': {
    keywords: ['FINANCIAL', 'FOLIO', 'BILL', 'AR_', 'AR$', 'PAYMENT', 'INVOICE', 'CREDIT'],
    priority: 'core',
    folder: 'core/financial'
  },
  'rooms': {
    keywords: ['ROOM', 'FLOOR', 'BUILDING', 'MAINTENANCE', 'HK_', 'HOUSEKEEPING'],
    priority: 'core',
    folder: 'core/rooms'
  },
  'rates': {
    keywords: ['RATE', 'PRICE', 'YIELD', 'HURDLE', 'DISCOUNT', 'PACKAGE', 'PRODUCT'],
    priority: 'operations',
    folder: 'operations/rates'
  },
  'catering': {
    keywords: ['EVENT', 'CATERING', 'FB$', 'GEM$', 'SC$', 'MENU', 'BANQUET'],
    priority: 'operations',
    folder: 'operations/catering'
  },
  'membership': {
    keywords: ['MEMBER', 'AWARD', 'POINTS', 'BENEFIT', 'ENROLLMENT', 'TIER'],
    priority: 'operations',
    folder: 'operations/membership'
  },
  'transactions': {
    keywords: ['TRX', 'TRANSACTION', 'POSTING', 'CHARGE'],
    priority: 'operations',
    folder: 'operations/transactions'
  },
  'configuration': {
    keywords: ['RESORT', 'APPLICATION', 'CONFIG', 'SETUP', 'PARAMETER', 'TEMPLATE'],
    priority: 'system',
    folder: 'system/configuration'
  },
  'interfaces': {
    keywords: ['IFC_', 'IFC$', 'INT_', 'GDS_', 'INTERFACE', 'EXTERNAL'],
    priority: 'system',
    folder: 'system/interfaces'
  },
  'statistics': {
    keywords: ['STAT_', 'REVENUE$', 'FORECAST', 'BUDGET', 'SNAPSHOT'],
    priority: 'system',
    folder: 'system/statistics'
  },
  'compliance': {
    keywords: ['TAX', 'FISCAL', '1099', 'COMPLIANCE', 'AUDIT'],
    priority: 'system',
    folder: 'system/compliance'
  },
  'other': {
    keywords: [],
    priority: 'other',
    folder: 'other'
  }
};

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

/**
 * Categorize a table by its functional area
 */
function categorizeTable(tableName) {
  const upperName = tableName.toUpperCase();
  
  for (const [category, config] of Object.entries(TABLE_CATEGORIES)) {
    if (category === 'other') continue;
    
    for (const keyword of config.keywords) {
      if (upperName.includes(keyword.toUpperCase())) {
        return {
          category,
          ...config
        };
      }
    }
  }
  
  return {
    category: 'other',
    ...TABLE_CATEGORIES.other
  };
}

/**
 * Get folder path for a table
 */
function getTableFolder(table) {
  const schema = table.owner.toLowerCase();
  
  // Special handling for OPERA schema
  if (schema === 'opera') {
    const categorization = categorizeTable(table.table_name);
    return path.join('opera-schema', categorization.folder);
  }
  
  // Special handling for OPERABLOB
  if (schema === 'operablob') {
    return 'operablob-schema';
  }
  
  // Special handling for OXI
  if (schema === 'oxi') {
    return 'oxi-schema';
  }
  
  // Special handling for APPQOSSYS
  if (schema === 'appqossys') {
    return 'appqossys-schema';
  }
  
  // Everything else goes to other-schemas
  return path.join('other-schemas', schema);
}

const OUTPUT_DIR = path.resolve(cfg.rag.corpusDir);

/**
 * Build corpus of markdown documentation from cached schema metadata
 * This creates structured documentation that can be used for RAG or LLM context
 */
export async function buildCorpus() {
  console.log('🔍 Loading cache to memory...');
  await loadCacheToMemory();
  
  console.log('📁 Creating output directory structure:', OUTPUT_DIR);
  await createDirectoryStructure();

  console.log('📊 Fetching tables from cache...');
  const tables = await models.TablesCache.getAllTables();
  
  console.log(`📝 Generating structured documentation for ${tables.length} tables...`);
  
  let processedCount = 0;
  let errorCount = 0;
  const stats = {
    'opera-schema': { core: 0, operations: 0, system: 0, other: 0 },
    'operablob-schema': 0,
    'oxi-schema': 0,
    'appqossys-schema': 0,
    'other-schemas': 0
  };

  for (const table of tables) {
    try {
      const folder = getTableFolder(table);
      await generateTableDocumentation(table, folder);
      
      // Update stats
      if (folder.startsWith('opera-schema')) {
        const priority = categorizeTable(table.table_name).priority;
        stats['opera-schema'][priority]++;
      } else if (folder.startsWith('operablob')) {
        stats['operablob-schema']++;
      } else if (folder.startsWith('oxi')) {
        stats['oxi-schema']++;
      } else if (folder.startsWith('appqossys')) {
        stats['appqossys-schema']++;
      } else {
        stats['other-schemas']++;
      }
      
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
  await generateSummaryDocumentation(tables, stats);

  console.log(`✅ Structured corpus generation complete!`);
  console.log(`   📊 Tables processed: ${processedCount}`);
  console.log(`   ❌ Errors: ${errorCount}`);
  console.log(`   📁 Output directory: ${OUTPUT_DIR}`);
  console.log('\n📊 Distribution:');
  console.log(`   OPERA Schema:`);
  console.log(`     - Core: ${stats['opera-schema'].core}`);
  console.log(`     - Operations: ${stats['opera-schema'].operations}`);
  console.log(`     - System: ${stats['opera-schema'].system}`);
  console.log(`     - Other: ${stats['opera-schema'].other}`);
  console.log(`   OPERABLOB: ${stats['operablob-schema']}`);
  console.log(`   OXI: ${stats['oxi-schema']}`);
  console.log(`   APPQOSSYS: ${stats['appqossys-schema']}`);
  console.log(`   Other Schemas: ${stats['other-schemas']}`);
}

/**
 * Create the directory structure for organized corpus
 */
async function createDirectoryStructure() {
  const dirs = [
    OUTPUT_DIR,
    path.join(OUTPUT_DIR, 'opera-docs'), // Keep existing docs
    path.join(OUTPUT_DIR, 'opera-schema/core/profiles'),
    path.join(OUTPUT_DIR, 'opera-schema/core/reservations'),
    path.join(OUTPUT_DIR, 'opera-schema/core/financial'),
    path.join(OUTPUT_DIR, 'opera-schema/core/rooms'),
    path.join(OUTPUT_DIR, 'opera-schema/operations/rates'),
    path.join(OUTPUT_DIR, 'opera-schema/operations/catering'),
    path.join(OUTPUT_DIR, 'opera-schema/operations/membership'),
    path.join(OUTPUT_DIR, 'opera-schema/operations/transactions'),
    path.join(OUTPUT_DIR, 'opera-schema/system/configuration'),
    path.join(OUTPUT_DIR, 'opera-schema/system/interfaces'),
    path.join(OUTPUT_DIR, 'opera-schema/system/statistics'),
    path.join(OUTPUT_DIR, 'opera-schema/system/compliance'),
    path.join(OUTPUT_DIR, 'opera-schema/other'),
    path.join(OUTPUT_DIR, 'operablob-schema'),
    path.join(OUTPUT_DIR, 'oxi-schema'),
    path.join(OUTPUT_DIR, 'appqossys-schema'),
    path.join(OUTPUT_DIR, 'other-schemas')
  ];
  
  for (const dir of dirs) {
    await fs.mkdir(dir, { recursive: true });
  }
}

/**
 * Generate markdown documentation for a single table
 */
async function generateTableDocumentation(table, folder) {
  const columns = getColumnsByTable(table.id);
  const relationships = findRelationshipsForTable(table.id);
  const synonyms = await models.Synonyms.findByTarget('table', table.id);
  
  // Get column synonyms
  const columnSynonyms = await models.Synonyms.findByTarget('column', null);
  const tableColumnSynonyms = columnSynonyms.filter(s => 
    columns.some(col => col.id === s.target_id)
  );

  const markdown = [];
  
  // Table header with priority indicator and category
  const priorityEmoji = getPriorityEmoji(table.priority);
  const categorization = categorizeTable(table.table_name);
  
  markdown.push(`# ${priorityEmoji} ${table.owner}.${table.table_name}`);
  markdown.push('');
  markdown.push(`**Category**: ${categorization.category.toUpperCase()} | **Priority**: ${categorization.priority.toUpperCase()}`);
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

  // Write to file in appropriate folder
  const filename = `${table.id.replace(/\./g, '__')}.md`;
  const folderPath = path.join(OUTPUT_DIR, folder);
  await fs.mkdir(folderPath, { recursive: true });
  const filepath = path.join(folderPath, filename);
  await fs.writeFile(filepath, markdown.join('\n'), 'utf8');
}

/**
 * Generate summary documentation
 */
async function generateSummaryDocumentation(tables, stats) {
  const markdown = [];
  
  markdown.push('# OPERA Database Schema Overview');
  markdown.push('');
  markdown.push(`Generated on: ${new Date().toISOString()}`);
  markdown.push(`Total tables: ${tables.length}`);
  markdown.push('');
  
  markdown.push('## Corpus Structure');
  markdown.push('');
  markdown.push('This corpus is organized hierarchically for optimal RAG performance:');
  markdown.push('');
  markdown.push('```');
  markdown.push('corpus/');
  markdown.push('├── opera-docs/          # User guide documentation (highest priority for business questions)');
  markdown.push('├── opera-schema/        # OPERA hotel management system tables');
  markdown.push('│   ├── core/            # Critical operational tables (priority boost: 0.8)');
  markdown.push('│   │   ├── profiles/    # Guest and company profiles, names, contacts');
  markdown.push('│   │   ├── reservations/# Bookings, allotments, blocks');
  markdown.push('│   │   ├── financial/   # Folios, transactions, AR, payments');
  markdown.push('│   │   └── rooms/       # Room inventory, housekeeping, maintenance');
  markdown.push('│   ├── operations/      # Mid-priority operational tables (priority boost: 0.5)');
  markdown.push('│   │   ├── rates/       # Rate codes, pricing, yield management');
  markdown.push('│   │   ├── catering/    # Events, banquets, menus');
  markdown.push('│   │   ├── membership/  # Loyalty programs, awards, points');
  markdown.push('│   │   └── transactions/# Transaction codes, postings, charges');
  markdown.push('│   ├── system/          # System tables (priority boost: 0.3)');
  markdown.push('│   │   ├── configuration/# Resort config, parameters, templates');
  markdown.push('│   │   ├── interfaces/  # External integrations (GDS, PMS, etc.)');
  markdown.push('│   │   ├── statistics/  # Stats, forecasts, snapshots');
  markdown.push('│   │   └── compliance/  # Tax, fiscal, audit tables');
  markdown.push('│   └── other/           # Uncategorized tables');
  markdown.push('├── operablob-schema/    # Binary storage tables');
  markdown.push('├── oxi-schema/          # OXI interface tables');
  markdown.push('├── appqossys-schema/    # System monitoring tables');
  markdown.push('└── other-schemas/       # Other database schemas');
  markdown.push('```');
  markdown.push('');

  markdown.push('## Distribution Summary');
  markdown.push('');
  markdown.push('| Schema | Category | Count |');
  markdown.push('|--------|----------|-------|');
  markdown.push(`| OPERA | Core - Profiles | ${stats['opera-schema'].core} |`);
  markdown.push(`| OPERA | Operations | ${stats['opera-schema'].operations} |`);
  markdown.push(`| OPERA | System | ${stats['opera-schema'].system} |`);
  markdown.push(`| OPERA | Other | ${stats['opera-schema'].other} |`);
  markdown.push(`| OPERABLOB | All | ${stats['operablob-schema']} |`);
  markdown.push(`| OXI | All | ${stats['oxi-schema']} |`);
  markdown.push(`| APPQOSSYS | All | ${stats['appqossys-schema']} |`);
  markdown.push(`| Other Schemas | All | ${stats['other-schemas']} |`);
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
    
    // Group by priority
    const critical = ownerTables.filter(t => t.priority === 1);
    const high = ownerTables.filter(t => t.priority === 2);
    const normal = ownerTables.filter(t => t.priority >= 3);
    
    if (critical.length > 0) {
      markdown.push(`- **Critical Priority** (${critical.length}): ${critical.map(t => t.table_name).slice(0, 5).join(', ')}${critical.length > 5 ? '...' : ''}`);
    }
    if (high.length > 0) {
      markdown.push(`- **High Priority** (${high.length}): ${high.map(t => t.table_name).slice(0, 5).join(', ')}${high.length > 5 ? '...' : ''}`);
    }
    if (normal.length > 0) {
      markdown.push(`- **Normal/Low Priority** (${normal.length})`);
    }
    markdown.push('');
  }

  // Write summary to file
  const filepath = path.join(OUTPUT_DIR, 'README.md');
  await fs.writeFile(filepath, markdown.join('\n'), 'utf8');
  
  console.log(`📄 Generated README.md with corpus structure overview`);
}

/**
 * Infer business domain from table name
 */
function inferBusinessDomain(tableName) {
  const domains = {
    'Guest Management': ['NAME', 'GUEST', 'PROFILE', 'CONTACT'],
    'Reservations': ['RESERVATION', 'BOOKING', 'ALLOTMENT', 'BLOCK'],
    'Financial': ['FINANCIAL', 'FOLIO', 'AR', 'PAYMENT', 'INVOICE'],
    'Rooms': ['ROOM', 'HOUSEKEEPING', 'MAINTENANCE', 'FLOOR'],
    'Rates & Revenue': ['RATE', 'PRICE', 'YIELD', 'HURDLE'],
    'Catering & Events': ['EVENT', 'CATERING', 'BANQUET', 'MENU'],
    'Membership & Loyalty': ['MEMBER', 'AWARD', 'POINTS', 'LOYALTY'],
    'Interfaces': ['INTERFACE', 'GDS', 'IFC', 'EXTERNAL'],
    'System Configuration': ['CONFIG', 'SETUP', 'PARAMETER', 'RESORT']
  };
  
  const upperName = tableName.toUpperCase();
  
  for (const [domain, keywords] of Object.entries(domains)) {
    if (keywords.some(kw => upperName.includes(kw))) {
      return domain;
    }
  }
  
  return 'General';
}

/**
 * Generate domain-specific insights
 */
function generateDomainInsights(table, columns, domain) {
  const insights = [];
  const columnNames = columns.map(c => c.column_name.toUpperCase());
  
  // Check for common patterns
  if (columnNames.includes('RESORT')) {
    insights.push('Multi-property aware - contains resort-specific data');
  }
  
  if (columnNames.includes('BEGIN_DATE') || columnNames.includes('END_DATE')) {
    insights.push('Time-bound data - includes date ranges');
  }
  
  if (columnNames.includes('INACTIVE_DATE') || columnNames.includes('ACTIVE_YN')) {
    insights.push('Supports soft deletes / inactive records');
  }
  
  if (columnNames.includes('INSERT_USER') || columnNames.includes('UPDATE_USER')) {
    insights.push('Audit trail enabled - tracks data changes');
  }
  
  return insights;
}

/**
 * Generate usage patterns
 */
function generateUsagePatterns(table, columns, relationships) {
  const patterns = [];
  const upperName = table.table_name.toUpperCase();
  const columnNames = columns.map(c => c.column_name.toUpperCase());
  
  // Infer patterns based on table characteristics
  if (relationships.length > 0) {
    patterns.push(`Joining with ${relationships.length} related table(s)`);
  }
  
  if (columnNames.includes('RESORT')) {
    patterns.push('Multi-property queries and filtering');
  }
  
  if (upperName.includes('STAT') || upperName.includes('SUMMARY')) {
    patterns.push('Reporting and analytics');
  }
  
  if (upperName.includes('TEMP') || upperName.includes('STAGE')) {
    patterns.push('Temporary data processing and staging');
  }
  
  if (columnNames.some(c => c.includes('DATE'))) {
    patterns.push('Date-based queries and time-series analysis');
  }
  
  if (patterns.length === 0) {
    patterns.push('General data storage and retrieval');
  }
  
  return patterns;
}

// CLI execution
if (import.meta.url === `file://${process.argv[1]}`) {
  buildCorpus()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error('❌ Corpus generation failed:', error);
      process.exit(1);
    });
}

