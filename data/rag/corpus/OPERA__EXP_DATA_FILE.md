# OPERA.EXP_DATA_FILE

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Export Data Id refer to table exp_data_hdr
- `EXP_FILE_SEQ` (NUMBER) **NOT NULL** – Primary Id
- `EXP_FILE_LOC` (VARCHAR2) – Export File Location
- `FILE_NAME` (VARCHAR2) – Export File Name
- `RECORD_START` (NUMBER) – Not Used
- `RECORD_END` (NUMBER) – Not Used
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `FILE_EXTN` (VARCHAR2) – Extension of the file
- `ERROR_TEXT` (VARCHAR2) – Error Messages during upload to a HTTP site.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_DATA_FILE.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)