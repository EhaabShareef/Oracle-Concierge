# OPERA.O2H_MIGRATIONS

## Columns
- `MIGRATION_ID` (VARCHAR2) **NOT NULL** – Unique Migration ID.
- `MIGRATION_PHASE` (VARCHAR2) – Migration phase: CONFIGURATION, DOWNTIME, POST DOWNTIME, or FINISHED
- `MIGRATION_STATUS` (VARCHAR2) – Current Migration status.
- `MIGRATION_STEP` (VARCHAR2) – Migration step.
- `MIGRATED_ROWS` (NUMBER) – Number of already migrated rows in current step.
- `TARGET_CHAIN_CODE` (VARCHAR2) – Chain code in the target schema.
- `AUTO_CONTINUE_YN` (VARCHAR2) – Indicates if Post Migration continues automatically.
- `APP_VERSION` (VARCHAR2) – OPERA version.
- `DBLINK` (VARCHAR2) – Database Link Name.
- `CUTOFF_DATE` (DATE) – Any data older than this date will not be migrated.
- `STOP_ON_ERROR_YN` (VARCHAR2) – Migration will stop in case of an error.
- `PROC_ID` (VARCHAR2) – Job ID (used in Batch_proc_ctrl).
- `SOURCE_SCHEMA` (VARCHAR2) **NOT NULL** – Source Schema Name.
- `SOURCE_SERVICE_NAME` (VARCHAR2) – Source Service Name.
- `SOURCE_PORT_NO` (VARCHAR2) – Source Port Number.
- `SOURCE_HOST` (VARCHAR2) – Source Host Name.
- `INSERT_USER` (NUMBER) – The User ID who inserted this record.
- `INSERT_DATE` (DATE) – The date this record was inserted.
- `SOURCE_CHAIN_CODE` (VARCHAR2) – ASP chain code to migrate from source schema.
- `SOURCE_RESORT` (VARCHAR2) – Comma separated list of properties to migrate.
- `ALL_PROFILES_YN` (VARCHAR2) – Indicates whether to migrate all profiles or not.
- `PROFILES_QUERY` (VARCHAR2) – Query for additional profiles to migrate, if ALL_PROFILES_YN=N.
- `MIGRATE_SID_YN` (VARCHAR2) – Indicates whether to migrate data from SID tables or not.
- `LAST_KEY` (VARCHAR2) – The last migrated value of the unique key.
- `DEBUG_YN` (VARCHAR2) – Debug Mode?
- `NO_OF_RESTARTS` (NUMBER) – Number of restarts of the migration process.
- `CODE_CONVERSION_YN` (VARCHAR2) – Are code conversions used in this migration ?
- `SHARE_PROFILES_YN` (VARCHAR2) – Are profiles shared in the target schema?
- `SCHEMAS` (VARCHAR2) – Comma separated list of the synonym schemas of the OPERA schema.
- `SCOPE` (VARCHAR2) – Migration scope.
- `MIGRATE_USERS_YN` (VARCHAR2) – Migrate application users or not.
- `BUSINESS_DATE` (DATE) – Latest Business Date at the time when the migration started.
- `START_DATE` (DATE) – Date when the migration downtime started.
- `SOURCE_CHAIN_DATE` (DATE) – Date when the chain code in the source schema was created.
- `ORIGINAL_MIGRATION_ID` (VARCHAR2) – Previous migration that was performed from the same source and chain into the same target chain.

## Synonyms
- opera (weight 4.789999999999991)