# OPERA.O2O_USER_PREFERENCES_TGT_INFO

## Columns
- `O2O_MIG_ID` (VARCHAR2) **NOT NULL** – Unique Migration Process Id created by the user.
- `EXTERNAL_RESORT` (VARCHAR2) – Name of the External Resort. Used for internal purposes.
- `PROFILES_W_O_MEMBERSHIPS_YN` (VARCHAR2) – Y will send the profiles without memberships.
- `EXCL_PROFILES_MEM_TYPES` (VARCHAR2) – List of membership types to exclude.
- `SEND_PROFILES_FIRST_YN` (VARCHAR2) – Y will send the profiles first during migration.
- `ONLY_PROFILES_RESVS_BLOCKS_AR` (VARCHAR2) – Y will send the profiles that are used in Reservations, Blocks and AR.
- `N_TARGET_RESORT` (VARCHAR2) – New Target Property
- `TARGET_PROPERTY` (VARCHAR2) – Pre-Installed Target Property
- `RESORT` (VARCHAR2) – Source Property.
- `PROF_1_STAY_IN_LAST_N_DAYS` (NUMBER) – Migrate profiles with at least one stay in the last N days. N represents the value in this field.
- `PROF_ATLEAST_N_PREV_STAYS` (NUMBER) – Migrate profiles with at least N previous stays. N represents the value in this field.
- `PROF_LAST_UPDATED` (DATE) – Migrate all profiles that have been updated later than this date. All the profiles that match this criteria, will be migrated irrespective of the user updating the profile.
- `INCL_STATISTICS_YN` (VARCHAR2) – Indicates if statistical data should be migrated.
- `MIGRATION_STATUS` (VARCHAR2) – Status of o2o Migration Valid values are COMPLETED, SUSPENDED etc.
- `RESERVATION_HIST_CUTOFF_DATE` (DATE) – Reservations, Blocks, Activities data older than this date will not be migrated. Null value will migrate all history.
- `ACTIVE_START_DATE` (DATE) – Start date used for Active Reservation, Allotments During Transfering data using OXI.
- `SEND_RELATED_PROFILES_FIRST_YN` (VARCHAR2) – Y is to send the related profiles first. N is to send the related profiles later. By default the value is Y.

## Synonyms
- opera (weight 4.789999999999991)