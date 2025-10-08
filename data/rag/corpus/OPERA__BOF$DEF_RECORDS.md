# OPERA.BOF$DEF_RECORDS

## Columns
- `BOF_RECORD_ID` (NUMBER) **NOT NULL** – Internal Number
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOF_INTF_CODE` (NUMBER) **NOT NULL** – Internal Number
- `MAIN_SEQUENCE_NO` (NUMBER) – Internal Number
- `RECORD_DESCRIPTION` (VARCHAR2) – Description of the Record.
- `EXPORT_FILE_LOCATION` (VARCHAR2) – No longer used. Export file location is determined through the app-server configuration.
- `EXPORT_FILE_NAME` (VARCHAR2) – Name of the Export File
- `APPEND_TO_FILE` (VARCHAR2) – Indicator to define whether to Apped to the Existing file or to Overwrite
- `FROM_CLAUSE` (VARCHAR2) – Table Name from where to pull the Data
- `GROUP_BY` (VARCHAR2) – Group by if the Property wants to group the data based on any column
- `WHERE_CONDITION` (VARCHAR2) – Limiting Condtion to export the Data
- `BOF_CODE1` (VARCHAR2) – UDF Columns
- `BOF_CODE2` (VARCHAR2) – UDF Columns
- `BOF_CODE3` (VARCHAR2) – UDF Columns
- `BOF_CODE5` (VARCHAR2) – UDF Columns
- `BOF_CODE4` (VARCHAR2) – UDF Columns
- `PRE_EXP_PROC` (VARCHAR2) – Procedure name to be run prior to executing the record.
- `POST_EXP_PROC` (VARCHAR2) – Procedure name to be run after executing the record.
- `RECORD_TYPE` (VARCHAR2) – Indicate whether this is a Revenue Record definition(RE) or City Ledger Record Definitions(CL)
- `FILE_TYPE` (VARCHAR2) – File Type to Indicate whether the File Type is Header(HDR),DETAIL (DTL),Footer (TTL)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOF$DEF_RECORDS.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$DEF_RECORDS.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$DEF_RECORD_COLUMNS.BOF_REC_ID **constraint** OPERA.BOF$DEF_RECORDS.BOF_RECORD_ID (confidence 0.9)