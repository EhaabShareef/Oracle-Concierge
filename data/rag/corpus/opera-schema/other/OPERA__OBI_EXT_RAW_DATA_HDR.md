# OPERA.OBI_EXT_RAW_DATA_HDR

## Columns
- `EXT_HDR_ID` (NUMBER) **NOT NULL** – Internal Header ID.
- `DATAMART_NAME` (VARCHAR2) **NOT NULL** – Datamart Name.
- `RAW_DATA_NAME` (VARCHAR2) **NOT NULL** – Raw Data Name.
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Internal ID referencing Primary Key of EXP_TEMP_DATA.
- `SRC_DATE` (DATE) **NOT NULL** – External File Source Date.
- `TOTAL_ROWS` (NUMBER) – Total rows extracted from External file.
- `RESORT` (VARCHAR2) – Property Code.
- `SRC_VER` (VARCHAR2) – External File Source version.
- `SRC_TYPE` (VARCHAR2) – External File Source type.
- `SRC_JOB` (VARCHAR2) – External File Source job.
- `SRC_SCRIPT_VER` (VARCHAR2) – External File Source script ver.
- `SRC_SEQ` (NUMBER) – External File seq.
- `SRC_FILE_NAME` (VARCHAR2) – External File name.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `STATUS` (VARCHAR2) – Status of Record. NEW, ERROR or COMPLETE.
- `ERROR` (VARCHAR2) – Error Description.
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)