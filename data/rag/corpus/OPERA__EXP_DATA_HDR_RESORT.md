# OPERA.EXP_DATA_HDR_RESORT

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Unique ID of parent table EXP_DATA_HDR.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the export for this property: PENDING, RUNNING, COMPLETED, FAILED.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created this record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_DATA_HDR_RESORT.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)