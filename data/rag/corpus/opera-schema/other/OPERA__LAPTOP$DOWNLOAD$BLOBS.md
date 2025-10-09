# OPERA.LAPTOP$DOWNLOAD$BLOBS

## Columns
- `SREP_ID` (NUMBER) **NOT NULL** – SalesManager ID/Employee ID
- `BLOB_ID` (NUMBER) **NOT NULL** – Internal ID
- `BLOB_ITEM` (BLOB) – Binary Large Object
- `CLOB_ITEM` (CLOB) – Character Large Object
- `TRANSFER_YN` (VARCHAR2) – Transferred ?
- `ORIGIN` (VARCHAR2) – Origin of BLOB Item LAPTOP or HOST
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)