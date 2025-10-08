/**
 * Table Priority Configuration
 * 
 * This configuration defines the operational importance and priority
 * of tables in the OPERA database for enhanced RAG retrieval and
 * corpus generation.
 */

export const TABLE_PRIORITIES = {
  // Critical operational tables - highest priority (1)
  // Based on actual OPERA database analysis - tables containing RESERVATION, NAME, FOLIO
  CRITICAL: [
    'ACTIVITY_RESERVATION_GUEST',
    'BM_RESERVATIONS',
    'BM_RESERVATION_DELIVERY',
    'EVENT$RESERVATION',
    'EVENT$RESERVATION_SHARE',
    'FP_RESERVATION_MESSAGE_GTT',
    'GDS$_RESERVATION_HEADER',
    'ITEM$RESERVATION',
    'NV_RESERVATION_DTL',
    'NV_RESERVATION_HDR',
    'RESERVATION$_HISTORY',
    'RESERVATION$_PAYMENT_METHODS',
    'RESERVATION$_RESTRICTIONS',
    'RESERVATION_ACTION',
    'RESERVATION_ALERTS',
    'RESERVATION_ALLOWANCE_SHARING',
    'RESERVATION_AWARDS',
    'RESERVATION_BALANCES',
    'RESERVATION_CANCEL_LIST',
    'RESERVATION_CANCEL_POLICY',
    'RESERVATION_CERTIFICATES',
    'RESERVATION_CHANGES',
    'RESERVATION_CHILDREN',
    'RESERVATION_COMMENT',
    'RESERVATION_COMM_PREF',
    'RESERVATION_CONF_LETTER',
    'RESERVATION_DAILY_ELEMENTS',
    'RESERVATION_DAILY_ELEMENT_NAME',
    'RESERVATION_DELIVERY_HISTORY',
    'RESERVATION_DEPOSIT_SCHEDULE',
    'RESERVATION_ECOUPONS',
    'RESERVATION_EXTENSIONS',
    'RESERVATION_EXTERNAL_DATA',
    'RESERVATION_FEATURES',
    'RESERVATION_ITEMS',
    'RESERVATION_ITEM_DETAILS',
    'RESERVATION_KEY_OPTIONS',
    'RESERVATION_LINKAGE_CNR',
    'RESERVATION_LOYALTY_SEGMENTS',
    'RESERVATION_MEMBERSHIPS',
    'RESERVATION_MERGES',
    'RESERVATION_NAME',
    'RESERVATION_NAME_JRNL',
    'RESERVATION_OVERRIDES',
    'RESERVATION_PACE',
    'RESERVATION_PREFERENCES',
    'RESERVATION_PRINTLOG',
    'RESERVATION_PRODUCTS',
    'RESERVATION_PRODUCT_PRICES',
    'RESERVATION_PROMOTIONS',
    'RESERVATION_RECEIPTS',
    'RESERVATION_RECEIPTS_JRNL',
    'RESERVATION_REGRETS',
    'RESERVATION_RESTRICTIONS_LOG',
    'RESERVATION_ROOM_MOVES',
    'RESERVATION_SPECIAL_REQUESTS',
    'RESERVATION_STAT_DAILY',
    'RESERVATION_STAT_DAILY_DUMMY',
    'RESERVATION_STAT_DAILY_SYNC',
    'RESERVATION_STAT_DAY_SUM',
    'RESERVATION_SUMMARY',
    'RESERVATION_SUMMARY_LOG',
    'RESERVATION_SUMMARY_LOG_SYNC',
    'RESERVATION_THRESHOLDS',
    'RESERVATION_TRANSFERS',
    'RESERVATION_UPSALE',
    'RESERVATION_VIRTUAL#',
    'RESERVATION_VIRTUAL#_JRNL_GTT',
    'RESERVATION_VOUCHER_BENEFITS',
    'RESERVATION_WELCOME_OFFERS',
    'STAGE_RESERVATION_STAT_DAILY',
    'STAGE_RESERVATION_SUMMARY',
    'TMP_RESERVATION_PERSON_LIST',
    // NAME tables
    'APPLICATION_PARAMETER_NAMES',
    'AR_NAME_TEMP',
    'CHNL_CNV_PARAM_NAMES',
    'JOB_SCH_TASK_Q_NAMES',
    'NAME',
    'NAME$DEPT_NOTES',
    'NAME$GOAL',
    'NAME$GOAL_DETAILS',
    'NAME$GOAL_REVTYPES',
    'NAME$NOTES',
    'NAME$OWNER',
    'NAME$PREFERENCES',
    'NAME$XREF',
    'NAME$_CLASS',
    'NAME$_CREDIT_CARD',
    'NAME$_NOTIFICATIONS',
    'NAME$_NOTIFICATION_RESORTS',
    'NAME$_TAX_TYPES',
    'NAME$_XREF_TYPES',
    'NAME_ADDRESS',
    'NAME_ADDRESS_ELEMENTS',
    'NAME_CENTRAL_STATS_INFO',
    'NAME_COMMISSION',
    'NAME_DELIVERY_METHODS',
    'NAME_DISCOUNTS',
    'NAME_DISCOUNT_DETAILS',
    'NAME_DOCUMENTS',
    'NAME_GUEST_LIST',
    'NAME_HOLD_COMMISSION',
    'NAME_KEYWORDS',
    'NAME_MATCH_DOMAINS',
    'NAME_MATCH_LIST',
    'NAME_MATCH_LOGS',
    'NAME_MATCH_RULES',
    'NAME_MERGE_LIST',
    'NAME_MERGE_LOG',
    'NAME_PHONE',
    'NAME_POTENTIALS',
    'NAME_PREFERENCES_TMP',
    'NAME_PURGE_LIST',
    'NAME_RESORT',
    'NAME_RESV_COMMNT_TEMPL',
    'NAME_RESV_TRACES_TEMPL',
    'NAME_SUBSCRIPTIONS',
    'NAME_VIRTUAL#',
    'OBI_SERVICE_NAME',
    'ORS_RESV_NAME',
    'ORS_RESV_NAME_AUDIT',
    'PROFILE_NAME_STRINGS',
    'RESERVATION_DAILY_ELEMENT_NAME',
    'RESERVATION_NAME',
    'RESERVATION_NAME_JRNL',
    'RFM_NAME_CURR_SCORE',
    'TMP_NAME$NOTES149640005',
    'YM_NAME_ADJUSTMENTS',
    // FOLIO tables
    'ASB_PROFORMA_FOLIOS',
    'DUPLICATE_FOLIO_TRACKER',
    'EXPORT_BUCKET_FOLIO_AMOUNTS',
    'FISCAL_FOLIO_PARAMETERS',
    'FISCAL_FOLIO_PARAM_TMPL_DTL',
    'FISCAL_FOLIO_PARAM_TMPL_HDR',
    'FISCAL_FOLIO_QUEUE',
    'FISCAL_FOLIO_TAX',
    'FISCAL_FOLIO_TAX_RESPONSE_DTLS',
    'FOLIO$_TAX',
    'FOLIO$_TYPE',
    'FOLIOS',
    'FOLIO_DETAIL',
    'FOLIO_INV_GRAND_TOTALS_DTL',
    'FOLIO_INV_GRAND_TOTALS_HDR',
    'FOLIO_LAYOUT_CONFIG',
    'FOLIO_PURGE_HISTORY',
    'FOLIO_PURGE_LOG',
    'FOLIO_PURGE_PROCESS',
    'FOLIO_PURGE_REBUILD_LIST',
    'FOLIO_PURGE_RESV_LIST',
    'FOLIO_PURGE_TRIAL_BALANCE',
    'FOLIO_TAX_FOR_INV_GRAND_TOTALS',
    'FOLIO_TAX_JRNL',
    'FOLIO_TYPE_DETAILS',
    'FOLIO_TYPE_LEGEND_MAPPING',
    'GST_AR_FOLIO_HEADER',
    'INFO_FOLIO_TRACKER_DTL',
    'INFO_FOLIO_TRACKER_HDR',
    'INFO_FOLIO_TRACKER_TRX',
    'MEMBERSHIP_LEVEL_FOLIOTEXT',
    'NV_FOLIO_DTL',
    'NV_FOLIO_HDR',
    'WORK_DOC_CC_FOLIO_LIST',
    'WORK_DOC_FOLIO_DETAIL',
    'WORK_DOC_FOLIO_FOOTER',
    'WORK_DOC_FOLIO_HEADER'
  ],

  // High importance tables - second priority (2)
  // Based on actual OPERA database analysis - tables containing FINANCIAL, RESORT, AR, APPLICATION
  HIGH: [
    // FINANCIAL tables
    'FINANCIAL_ARHC_REP',
    'FINANCIAL_STAT_DAILY',
    'FINANCIAL_TRANSACTIONS',
    'FINANCIAL_TRANSACTIONS_JRNL',
    // RESORT tables
    'ALTERNATE_RESORT',
    'BM_RESORTS',
    'CHANGE_RESORT_LOG',
    'CLAIM_ADJ_LIMITS_RESORTS',
    'CRO_RESORTS',
    'DATABASE_RESORTS',
    'DATABASE_RESORT_UTIL',
    'ENTITY_DETAIL_RESORT',
    'EXP_DATA_HDR_RESORT',
    'EXP_FILE_HDR_RESORT',
    'EXT_SYS_ACTIVE_RESORT',
    'GDS_ACCESS_CODE_RESORTS',
    'GDS_CONV_RESORTS',
    'GDS_RESORT_CCTYPES',
    'GDS_RESORT_CONFIRM_CODES',
    'GDS_RESORT_REFRESH',
    'INT_RESORT_CONV_CODES',
    'INT_RESORT_GROUPS',
    'MEMBERSHIP_RESORTS',
    'MEMBERSHIP_RESORT_GROUPS',
    'MEMBERSHIP_RESORT_GROUP_CODES',
    'NAME$_NOTIFICATION_RESORTS',
    'NAME_RESORT',
    'OBI_AW_BUILD_RESORTS',
    'OBP_RESORTS',
    'OPERA_ECERT_RESORTS',
    'OPERA_ECERT_TYPE_RESORTS',
    'ORMS_RESORT_COMPETITORS',
    'ORMS_RESORT_QUOT_OFFSET',
    'OVOS_RESORT_ADJ_REASON',
    'OVOS_RESORT_DED_CODE',
    'OVOS_RESORT_DOC',
    'OVOS_RESORT_INSURANCE',
    'PMS_TERMINALS_RESORT',
    'PROFILE_RESORT_REGIONS',
    'REP_RESORT_CODES',
    'RESORT',
    'RESORT$ACTIVITY_TYPES',
    'RESORT$NOTES',
    'RESORT$NOTE_TYPE_DEFAULTS',
    'RESORT$NOTIFICATION',
    'RESORT$SPACE_INFO',
    'RESORT$SPACE_SETUP',
    'RESORT$_MARKETING_CITIES',
    'RESORT$_MARKETS',
    'RESORT$_ROOM_CATEGORY',
    'RESORT_ACCESS',
    'RESORT_AIRPORTS',
    'RESORT_ALERTS',
    'RESORT_ALLOTMENT_OFFSET_TYPE',
    'RESORT_AMENITY_LEVEL_LINKS',
    'RESORT_ASSIGNMENT_REASONS',
    'RESORT_ATTRACTION',
    'RESORT_BOOKING_STATUS',
    'RESORT_BOOKING_STATUS_NEXT',
    'RESORT_BRACELET_RULES',
    'RESORT_BUDGET_FORECAST',
    'RESORT_BUDGET_FORECAST_JRNL',
    'RESORT_CALENDAR_EVENTS',
    'RESORT_CALENDAR_EVENT_DATES',
    'RESORT_COMMISSION',
    'RESORT_COMMISSION_DETAIL',
    'RESORT_COMMISSION_DETAIL_RES',
    'RESORT_CONTACTS',
    'RESORT_COPY_HELPER',
    'RESORT_CORPORATE_INFO',
    'RESORT_COUNTRY',
    'RESORT_CREDIT_CARD',
    'RESORT_CREDIT_RATINGS',
    'RESORT_CUTOFF_SCHEDULE',
    'RESORT_DAY_LABEL',
    'RESORT_DAY_TYPE',
    'RESORT_DAY_TYPE_DATES',
    'RESORT_DELIVERY_MARKUPS',
    'RESORT_DELIVERY_METHODS',
    'RESORT_EXCLUSIVE_PREFERENCES',
    'RESORT_FACILITIES',
    'RESORT_FEATURE',
    'RESORT_FISCAL_OPERATIONS',
    'RESORT_FISCAL_PARTNERS',
    'RESORT_FISCAL_PAYMENT_METHODS',
    'RESORT_FNS_RULES',
    'RESORT_GUARANTEES',
    'RESORT_HK_BREAKOUT',
    'RESORT_HK_BREAKOUT_DETAILS',
    'RESORT_HK_DAILY_TASK',
    'RESORT_HK_DAILY_TASK_EMP',
    'RESORT_HK_EMPLOYEES',
    'RESORT_HK_EMPLOYEE_POINTS',
    'RESORT_HK_FLOORS',
    'RESORT_HK_GROUPS',
    'RESORT_HK_SECTIONS',
    'RESORT_HK_TASKS',
    'RESORT_IMAGE_ID',
    'RESORT_LOCATOR_TEXT',
    'RESORT_MESSAGE',
    'RESORT_ORIGINS_OF_BOOKING',
    'RESORT_OUTLET',
    'RESORT_PRODUCTS',
    'RESORT_PRODUCTS_GROUP',
    'RESORT_PROFILE_STAT_DAILY',
    'RESORT_RATE_CATEGORY',
    'RESORT_RATE_CLASSES',
    'RESORT_RATE_NOTES',
    'RESORT_RATE_PRODUCTS',
    'RESORT_RATE_PRODUCT_PRICES',
    'RESORT_RESTAURANTS',
    'RESORT_ROOM_CAT_COMBINATIONS',
    'RESORT_ROOM_CAT_FEATURE',
    'RESORT_ROOM_CLASSES',
    'RESORT_ROOM_STATUS_REASON',
    'RESORT_SCRIPTS',
    'RESORT_SERVICE_REQUESTS',
    'RESORT_SGUEST_CONFIG',
    'RESORT_TRANSPORTATION',
    'RESORT_TRANSPORTATION_PREFS',
    'RESORT_TURNAWAY',
    'RESORT_TURNDOWN_RULES',
    'RESORT_TYPE',
    'RESORT_UDFS',
    'RMON_RESORTS',
    'RMON_RESORTS_INTERFACES',
    'RMON_RESORT_GROUPS',
    'RMON_RESORT_GROUP_DTLS',
    'SH_RESORT_PRODUCTS',
    'SH_RESORT_RATE_CATEGORY',
    'SH_RESORT_ROOM_CATEGORY_BAK',
    'STAGE_PROFILE_ACSCD_RESORTS',
    'STAGE_PROFILE_RESORT_DATA',
    'STAGE_PROFILE_RESORT_LIST',
    'USER_RESORT_ACCESS',
    // AR tables (many tables contain AR in their names)
    'AR$_ACCOUNT',
    'AR$_ACCOUNT_TYPES',
    'AR$_FLAGGED_REASONS',
    'AR$_MAILING_HISTORY',
    'AR$_NOTES',
    'AR$_REMINDER_CYCLE',
    'AR$_STMT_HISTORY',
    'AR$_TRACES',
    'ARI_DETAIL',
    'ARI_HEADER',
    'ARTICLE$_CODES',
    'ARTICLE$_CODES_JRNL',
    'ARTICLE$_REVENUES',
    'AR_ACTION',
    'AR_CORRECTION_ERRORS',
    'AR_CREDIT_CARD_SETTLE',
    'AR_CREDIT_CARD_SETTLE_JRNL',
    'AR_CREDIT_TRNS_LIST',
    'AR_INVOICE_HEADER',
    'AR_INVOICE_HEADER_JRNL',
    'AR_NAME_TEMP',
    'AR_NOFAX_RECORDS',
    // APPLICATION tables
    'APPLICATION$_USER',
    'APPLICATION_INVENTORY',
    'APPLICATION_PARAMETERS$_BAK',
    'APPLICATION_PARAMETER_NAMES',
    'APPLICATION_PARAMETER_VALUES',
    'APPLICATION_USER_GROUPINGS',
    'APPLICATION_USER_PW',
    'MENU_APPLICATIONS',
    'PAYMENT_APPLICATION',
    'PAYMENT_APPLICATION_JRNL'
  ],

  // Normal importance tables - default priority (3)
  NORMAL: [
    // Most other operational tables fall here by default
  ],

  // Low importance tables - fourth priority (4)
  // Based on actual OPERA database analysis - tables containing TEMP, STAGE, BACKUP
  LOW: [
    'AUDIT_LOGS',           // Audit trail tables
    'SYSTEM_CONFIG',        // System configuration
    'BACKUP_TABLES',        // Backup/historical data
    'TEMP_TABLES',          // Temporary tables
    'WORKFLOW_LOGS',        // Workflow logs
    'NOTIFICATION_LOGS',    // Notification logs
    // TEMP tables
    'TEMP_NEW_NAME_DATA',
    'TEMP_OLD_NAME_DATA',
    'TMP_RESERVATION_PERSON_LIST',
    'TMP_NAME$NOTES149640005',
    // STAGE tables
    'STAGE_RESERVATION_STAT_DAILY',
    'STAGE_RESERVATION_SUMMARY',
    'STAGE_PROFILE_ACSCD_RESORTS',
    'STAGE_PROFILE_RESORT_DATA',
    'STAGE_PROFILE_RESORT_LIST',
    // BACKUP tables
    'SH_RESORT_ROOM_CATEGORY_BAK',
    'APPLICATION_PARAMETERS$_BAK'
  ],

  // Archive tables - lowest priority (5)
  ARCHIVE: [
    'HISTORICAL_DATA',      // Archived historical data
    'OLD_RESERVATIONS',     // Archived reservations
    'DELETED_RECORDS',      // Soft-deleted records
    'MIGRATION_BACKUPS',    // Migration backups
    // Archive/Historical tables
    'RESERVATION$_HISTORY',
    'AR$_MAILING_HISTORY',
    'AR$_STMT_HISTORY',
    'FOLIO_PURGE_HISTORY',
    'RESORT_BUDGET_FORECAST_JRNL'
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
