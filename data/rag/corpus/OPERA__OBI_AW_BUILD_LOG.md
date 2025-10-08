# OPERA.OBI_AW_BUILD_LOG

## Columns
- `AW_NAME` (VARCHAR2) **NOT NULL** – The Analytic Workspace name
- `CUBE_NAME` (VARCHAR2) **NOT NULL** – The name of the OLAP cube
- `SNAPSHOT_DATE` (DATE) **NOT NULL** – The date the data (snapshot) is taken
- `START_TIME` (DATE) – The begin date for the considered timeframe
- `FINISH_TIME` (DATE) – The end date for the considered timeframe
- `STATUS` (VARCHAR2) – The status of the job (RUNNING, STOPPED, FAILED, UNKNOWN, SUCCESS)
- `LOADID` (NUMBER) – The loadid (unique identifier for the olapsys.xml_load_log table)
- `COMMENTS` (VARCHAR2) – Comments 
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER) – Indicates which user has last modified this Build.
- `PROCESSED` (NUMBER) – Number of successfully processed records
- `REJECTED` (NUMBER) – Number of rejected records
- `BUILD_STARTED` (DATE) – Time the job was started
- `BUILD_COMPLETED` (DATE) – Time the job was completed
- `DIM_NAME` (VARCHAR2) – Name of the dimension being built
- `CLEANDIM_YN` (VARCHAR2)
- `CLEANATTR_YN` (VARCHAR2)
- `BUILD_LOG_ID` (NUMBER) – Log ID. New Primary Key
- `RESORT_LIST` (VARCHAR2) – List of resorts being rebuilt
- `CMD_TYPE` (VARCHAR2) – Type of command being issued (CUBE, DIM, REFRESH_AW, ..)
- `REBUILD_YN` (VARCHAR2) – Indicates if the Cube will be Rebuilt.
- `COPY_NAME` (VARCHAR2) – Name of the temporary copy cube
- `PARENT_BUILD_LOG_ID` (NUMBER) – Parent Build Log ID.
- `DROP_CUBE_YN` (VARCHAR2) – Indicates if the Cube will be dropped prior to Full Rebuild of this Build.
- `DROP_AW_YN` (VARCHAR2) – Indicates if the AW (Analytic Workspace) will be dropped prior to Full Rebuild of this Build.
- `ATTEMPT` (NUMBER) **NOT NULL** – The attempt number
- `INSERT_DATE` (DATE)
- `BUSINESS_DATE` (DATE) – The business date the job was started
- `INSERT_USER` (NUMBER) – Indicates which user has scheduled this Build.
- `SCHEMA_NAME` (VARCHAR2) **NOT NULL** – The schema that owns the Analytic Workspace

## Synonyms
- opera (weight 4.789999999999991)