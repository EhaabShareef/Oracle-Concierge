# OPERA.LMI_FILES

## Columns
- `FILE_ID` (NUMBER) **NOT NULL** – Unique ID.
- `IMPORT_ID` (NUMBER) – Import to which this file is attached.
- `FILE_TYPE` (VARCHAR2) – Type of the file.
- `FILE_NAME` (VARCHAR2) **NOT NULL** – Name of the file.
- `FILE_STATUS` (VARCHAR2) – Current status of file NEW/UPLOADED/VALIDATING/VALIDATED/IMPORTING/IMPORTED.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted this record.
- `UPDATE_USER` (NUMBER) – The user who last updated this record.
- `INSERT_DATE` (DATE) – The date when this file was first uploaded.
- `UPDATE_DATE` (DATE) – The last date when this file was reuploaded.
- `TOTAL_COUNT` (NUMBER) – Total number of records that are present in the file.
- `VALID_REC_COUNT` (NUMBER) – Total number of records that are validated.
- `IMPORT_REC_COUNT` (NUMBER) – Total number of records that were imported.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LMI_FILES.FILE_TYPE **constraint** OPERA.LMI_FILE_TYPE.FILE_TYPE (confidence 0.9)
- OPERA.LMI_STAGE.FILE_ID **constraint** OPERA.LMI_FILES.FILE_ID (confidence 0.9)
- OPERA.LMI_FILE_LOBS.FILE_ID **constraint** OPERA.LMI_FILES.FILE_ID (confidence 0.9)
- OPERA.LMI_FILES.IMPORT_ID **constraint** OPERA.LMI_IMPORT.IMPORT_ID (confidence 0.9)