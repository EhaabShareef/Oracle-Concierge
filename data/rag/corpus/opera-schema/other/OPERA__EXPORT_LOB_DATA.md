# OPERA.EXPORT_LOB_DATA

> This table is used to store encrypted export data from the OPERA Cloud file system

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Internal export data ID.
- `EXP_BLOB_DATA` (BLOB) – Storage for the encrypted export data.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – ID of the parent record in EXP_FILE_HDR table.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `FILE_NAME` (VARCHAR2) – Export File Name.
- `FILE_EXTN` (VARCHAR2) – Extension of the file.
- `UPDATE_DATE` (DATE) – Update date when the EXPORT file is updated
- `UPDATE_USER` (NUMBER) – User who updates the Export file
- `EXPORT_TYPE` (VARCHAR2) – Type of export: BOF, GENERAL etc.
- `PMS_STATUS` (VARCHAR2) – PMS status of this record: COMPLETED or NEW.
- `BUSINESS_DATE` (DATE) – Business date when export was created.
- `EXP_DATA_HDR_ID` (NUMBER) **NOT NULL** – ID of the parent record in EXP_DATA_HDR table.

## Synonyms
- opera (weight 4.789999999999991)