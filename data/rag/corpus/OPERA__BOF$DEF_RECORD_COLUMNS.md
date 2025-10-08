# OPERA.BOF$DEF_RECORD_COLUMNS

## Columns
- `BOF_REC_ID` (NUMBER) **NOT NULL** – Internal Number
- `BOF_COL_ID` (NUMBER) – Internal Number
- `MAIN_SEQ_NO` (NUMBER) – Internal Number
- `SEQ_NO` (NUMBER) – Internal Number
- `BOF_INTF_CODE` (NUMBER) **NOT NULL** – Internal Number
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COLUMN_NAME` (VARCHAR2) – Name of the Column to export the data
- `COLUMN_LENGTH` (NUMBER) – Length of the column data to be exported
- `DATA_TYPE` (VARCHAR2) – Data Type of the column to be extracted
- `FORMAT` (VARCHAR2) – Format Mask
- `AMT_COLUMN` (VARCHAR2) – Internal Value
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (VARCHAR2) – The user that created the record
- `UPDATE_USER` (VARCHAR2) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `ALIGN_LEFT_RIGHT` (VARCHAR2) – Allignment Indicated to tell whether to Right Align the Data tor Left Align the Data
- `GUID` (RAW) – Unique Row Identifier.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOF$DEF_RECORD_COLUMNS.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$DEF_RECORD_COLUMNS.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$DEF_RECORD_COLUMNS.BOF_REC_ID **constraint** OPERA.BOF$DEF_RECORDS.BOF_RECORD_ID (confidence 0.9)