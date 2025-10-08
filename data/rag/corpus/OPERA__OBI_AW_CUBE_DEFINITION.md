# OPERA.OBI_AW_CUBE_DEFINITION

## Columns
- `SCHEMA_NAME` (VARCHAR2) **NOT NULL** – The schema that owns the Analytic Workspace (usually OPERABI)
- `AW_NAME` (VARCHAR2) **NOT NULL** – The name of the analytic workspace (usually OPERABIAW)
- `CUBE_NAME` (VARCHAR2) **NOT NULL** – The name of the OLAP cube
- `ACTIVE_YN` (VARCHAR2) – Is the cube active ('Y','N')
- `START_DATE` (DATE) – Start date for cube refresh
- `END_DATE` (DATE) – End Date for cube refresh
- `REPEAT_INTERVAL` (VARCHAR2) – Repeat Interval for cube refresh
- `START_TIME` (DATE)
- `REFRESH_TS` (DATE)
- `FULL_BUILD_PROCS` (NUMBER) – Number of processes that will be used for the full rebuild
- `MAX_BUILD_TIME` (NUMBER) – Number of minutes without an update after which the job is timed out
- `REBUILD_DAYS` (NUMBER) – Number of past days refreshed in each daily build
- `TEMP_INSERT_ROW_LIMIT` (NUMBER)
- `DAILY_RESUBMIT_MINS` (NUMBER) – Number of minutes before a second incremental build attempt is scheduled in case of failure
- `FULL_RESUBMIT_MINS` (NUMBER) – Number of minutes before a second full build attempt is scheduled in case of failure
- `INCLUDE_FORECAST_YN` (VARCHAR2) – Indicates if the Cube will include forecast data.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `SELECT_HINT` (VARCHAR2) – Hint to be used when selecting from the fact view.
- `MAX_LOAD_PROCS` (NUMBER) – Maximum processes to use during data load from Opera. Default is a process for every Quarter Year.
- `LAST_CACHE_CLEAR_TIME` (DATE) – Stores the timestamp when the cache for the Cube was last cleared.
- `ESTIMATED_SIZE` (NUMBER)
- `ESTIMATION_DATE` (DATE)
- `REBUILD_YN` (VARCHAR2) – Does the cube need to be rebuilt
- `DAILY_BUILD_PROCS` (NUMBER) – Number of processes that will be used for the daily incremental build

## Synonyms
- opera (weight 4.789999999999991)