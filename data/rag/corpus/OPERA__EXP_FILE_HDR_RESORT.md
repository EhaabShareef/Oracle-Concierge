# OPERA.EXP_FILE_HDR_RESORT

## Columns
- `INSERT_USER` (NUMBER) – The user who created this record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `INSERT_DATE` (DATE) – The date the record was created.
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – Unique ID of parent table EXP_FILE_HDR.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_FILE_HDR_RESORT.EXP_FILE_ID **constraint** OPERA.EXP_FILE_HDR.EXP_FILE_ID (confidence 0.9)