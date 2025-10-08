# OPERA.OBI_AW_BUILD_LOG_JRNL

## Columns
- `SCHEMA_NAME` (VARCHAR2) **NOT NULL**
- `AW_NAME` (VARCHAR2) **NOT NULL**
- `CUBE_NAME` (VARCHAR2) **NOT NULL**
- `SNAPSHOT_DATE` (DATE) **NOT NULL**
- `START_TIME` (DATE)
- `FINISH_TIME` (DATE)
- `STATUS` (VARCHAR2)
- `LOADID` (NUMBER)
- `COMMENTS` (VARCHAR2)
- `BUSINESS_DATE` (DATE)
- `ATTEMPT` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE)
- `UPDATE_DATE` (DATE)
- `INSERT_USER` (NUMBER) – Indicates which user has scheduled this Build.
- `UPDATE_USER` (NUMBER) – Indicates which user has last modified this Build.
- `PROCESSED` (NUMBER)
- `REJECTED` (NUMBER)
- `BUILD_STARTED` (DATE)
- `BUILD_COMPLETED` (DATE)
- `DIM_NAME` (VARCHAR2)
- `BUILD_LOG_ID` (NUMBER)
- `CLEANDIM_YN` (VARCHAR2)
- `CLEANATTR_YN` (VARCHAR2)
- `RESORT_LIST` (VARCHAR2)
- `CMD_TYPE` (VARCHAR2)
- `DIU_FLAG` (VARCHAR2)
- `DROP_CUBE_YN` (VARCHAR2) – Indicates if the Cube will be dropped prior to Full Rebuild of this Build.
- `DROP_AW_YN` (VARCHAR2) – Indicates if the AW (Analytic Workspace) will be dropped prior to Full Rebuild of this Build.
- `OBI_AW_BUILD_LOG_JRNL_SEQNO` (NUMBER) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)