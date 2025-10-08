/**
 * Table Priority Configuration
 * 
 * This configuration defines the operational importance and priority
 * of tables in the OPERA database for enhanced RAG retrieval and
 * corpus generation.
 */

export const TABLE_PRIORITIES = {
  // Critical operational tables - highest priority (1)
  CRITICAL: [
    'RESERVATIONS',           // Core reservation data
    'GUESTS',                // Guest information
    'ROOMS',                 // Room inventory
    'RATE_CATEGORIES',       // Pricing information
    'RESORT',                // Property information
    'RESERVATION_NAME',      // Reservation details
    'ROOM_ALLOTMENTS',       // Room assignments
    'BLOCK_ROOMS',           // Room blocks
    'ROOM_RESERVATIONS',     // Room reservation links
    'GUEST_PREFERENCES',     // Guest preferences
  ],

  // High importance tables - second priority (2)
  HIGH: [
    'RESERVATION_PAYMENTS',  // Payment information
    'PAYMENT_METHODS',       // Payment methods
    'CANCELLATION_POLICIES', // Cancellation rules
    'ROOM_TYPES',           // Room type definitions
    'RATE_CODES',           // Rate code definitions
    'MARKET_CODES',         // Market segmentation
    'SOURCE_CODES',         // Booking sources
    'GUEST_HISTORY',        // Guest stay history
    'ROOM_STATUS',          // Current room status
    'HOUSEKEEPING_STATUS',  // Housekeeping status
    'ROOM_MAINTENANCE',     // Maintenance records
    'GUEST_SERVICES',       // Guest service requests
    'ROOM_SERVICES',        // Room service orders
    'FOLIO_TRANSACTIONS',   // Guest folio transactions
    'CREDIT_CARDS',         // Credit card information
  ],

  // Normal importance tables - default priority (3)
  NORMAL: [
    // Most other operational tables fall here by default
  ],

  // Low importance tables - fourth priority (4)
  LOW: [
    'AUDIT_LOGS',           // Audit trail tables
    'SYSTEM_CONFIG',        // System configuration
    'BACKUP_TABLES',        // Backup/historical data
    'TEMP_TABLES',          // Temporary tables
    'WORKFLOW_LOGS',        // Workflow logs
    'NOTIFICATION_LOGS',    // Notification logs
  ],

  // Archive tables - lowest priority (5)
  ARCHIVE: [
    'HISTORICAL_DATA',      // Archived historical data
    'OLD_RESERVATIONS',     // Archived reservations
    'DELETED_RECORDS',      // Soft-deleted records
    'MIGRATION_BACKUPS',    // Migration backups
  ]
};

/**
 * Get priority level for a table
 * @param {string} tableName - The table name to check
 * @returns {number} Priority level (1=Critical, 2=High, 3=Normal, 4=Low, 5=Archive)
 */
export function getTablePriority(tableName) {
  const upperTableName = tableName.toUpperCase();
  
  if (TABLE_PRIORITIES.CRITICAL.includes(upperTableName)) return 1;
  if (TABLE_PRIORITIES.HIGH.includes(upperTableName)) return 2;
  if (TABLE_PRIORITIES.LOW.includes(upperTableName)) return 4;
  if (TABLE_PRIORITIES.ARCHIVE.includes(upperTableName)) return 5;
  
  return 3; // Default to Normal
}

/**
 * Check if a table is operationally important
 * @param {string} tableName - The table name to check
 * @returns {boolean} True if operationally important
 */
export function isOperationalTable(tableName) {
  const priority = getTablePriority(tableName);
  return priority <= 2; // Critical or High priority
}

/**
 * Get business context for a table
 * @param {string} tableName - The table name
 * @returns {string} Business context description
 */
export function getTableBusinessContext(tableName) {
  const upperTableName = tableName.toUpperCase();
  
  const contexts = {
    'RESERVATIONS': 'Core reservation data containing guest stays, dates, and booking details',
    'GUESTS': 'Master guest profile information and contact details',
    'ROOMS': 'Room inventory and physical room definitions',
    'RATE_CATEGORIES': 'Pricing structure and rate category definitions',
    'RESORT': 'Property information and configuration',
    'RESERVATION_NAME': 'Detailed reservation information and preferences',
    'ROOM_ALLOTMENTS': 'Room assignments and availability management',
    'BLOCK_ROOMS': 'Room blocks for group bookings and events',
    'ROOM_RESERVATIONS': 'Links reservations to specific rooms',
    'GUEST_PREFERENCES': 'Guest preferences and special requests',
    'RESERVATION_PAYMENTS': 'Payment information and transaction history',
    'PAYMENT_METHODS': 'Accepted payment methods and processing',
    'ROOM_TYPES': 'Room type definitions and configurations',
    'RATE_CODES': 'Rate code definitions and pricing rules',
    'MARKET_CODES': 'Market segmentation and business rules',
    'SOURCE_CODES': 'Booking source tracking and analysis',
    'GUEST_HISTORY': 'Historical guest stay information',
    'ROOM_STATUS': 'Current status of all rooms',
    'HOUSEKEEPING_STATUS': 'Housekeeping workflow and status',
    'FOLIO_TRANSACTIONS': 'Guest folio charges and payments',
  };
  
  return contexts[upperTableName] || 'Operational table in the OPERA hotel management system';
}

/**
 * Get column importance for specific critical columns
 * @param {string} tableName - The table name
 * @param {string} columnName - The column name
 * @returns {number} Column importance (1=Critical, 2=High, 3=Normal, 4=Low)
 */
export function getColumnImportance(tableName, columnName) {
  const upperTableName = tableName.toUpperCase();
  const upperColumnName = columnName.toUpperCase();
  
  // Critical columns that are essential for understanding
  const criticalColumns = {
    'RESERVATIONS': ['RESV_NAME_ID', 'GUEST_ID', 'ARRIVAL', 'DEPARTURE', 'ROOM', 'RATE_CODE'],
    'GUESTS': ['GUEST_ID', 'FIRST_NAME', 'LAST_NAME', 'EMAIL', 'PHONE'],
    'ROOMS': ['ROOM', 'ROOM_TYPE', 'ROOM_STATUS'],
    'RESERVATION_NAME': ['RESV_NAME_ID', 'CONFIRMATION_NO', 'GUEST_NAME'],
  };
  
  // High importance columns
  const highColumns = {
    'RESERVATIONS': ['MARKET_CODE', 'SOURCE_CODE', 'ADULTS', 'CHILDREN', 'STATUS'],
    'GUESTS': ['ADDRESS', 'CITY', 'COUNTRY', 'PREFERRED_LANGUAGE'],
    'ROOMS': ['FLOOR', 'VIEW', 'SMOKING', 'MAINTENANCE_STATUS'],
  };
  
  if (criticalColumns[upperTableName]?.includes(upperColumnName)) return 1;
  if (highColumns[upperTableName]?.includes(upperColumnName)) return 2;
  
  // Default based on table priority
  const tablePriority = getTablePriority(tableName);
  if (tablePriority <= 2) return 2; // High for critical/high priority tables
  if (tablePriority === 3) return 3; // Normal for normal tables
  return 4; // Low for low/archive tables
}

/**
 * Get business purpose for specific columns
 * @param {string} tableName - The table name
 * @param {string} columnName - The column name
 * @returns {string} Business purpose description
 */
export function getColumnBusinessPurpose(tableName, columnName) {
  const upperTableName = tableName.toUpperCase();
  const upperColumnName = columnName.toUpperCase();
  
  const purposes = {
    'RESERVATIONS': {
      'RESV_NAME_ID': 'Links to detailed reservation information',
      'GUEST_ID': 'References the guest profile',
      'ARRIVAL': 'Guest check-in date',
      'DEPARTURE': 'Guest check-out date',
      'ROOM': 'Assigned room number',
      'RATE_CODE': 'Applied rate code for pricing',
      'MARKET_CODE': 'Market segment classification',
      'SOURCE_CODE': 'Booking source identifier',
      'ADULTS': 'Number of adult guests',
      'CHILDREN': 'Number of child guests',
      'STATUS': 'Current reservation status',
    },
    'GUESTS': {
      'GUEST_ID': 'Unique guest identifier',
      'FIRST_NAME': 'Guest first name',
      'LAST_NAME': 'Guest last name',
      'EMAIL': 'Primary email address',
      'PHONE': 'Primary phone number',
      'ADDRESS': 'Guest address',
      'CITY': 'Guest city',
      'COUNTRY': 'Guest country',
      'PREFERRED_LANGUAGE': 'Guest language preference',
    },
    'ROOMS': {
      'ROOM': 'Room number/identifier',
      'ROOM_TYPE': 'Type of room (suite, standard, etc.)',
      'ROOM_STATUS': 'Current room status (clean, dirty, OOO)',
      'FLOOR': 'Floor location',
      'VIEW': 'Room view type',
      'SMOKING': 'Smoking preference',
      'MAINTENANCE_STATUS': 'Maintenance status',
    }
  };
  
  return purposes[upperTableName]?.[upperColumnName] || 
         `Business field in ${tableName} table`;
}
