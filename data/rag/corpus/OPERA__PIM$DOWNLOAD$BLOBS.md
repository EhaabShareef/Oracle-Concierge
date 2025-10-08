# OPERA.PIM$DOWNLOAD$BLOBS

## Columns
- `BLOB_ID` (NUMBER) **NOT NULL** – Primary Key
- `SREP_ID` (NUMBER) **NOT NULL** – Sales Rep ID
- `BLOB_ITEM` (BLOB) – Binary Object
- `CLOB_ITEM` (CLOB) – Character Object
- `TRANSFER_YN` (VARCHAR2) – Y if transferred
- `ORIGIN` (VARCHAR2) – possbile values: HOST or PIM
- `INSERT_DATE` (DATE) – Date record was inserted
- `INSERT_USER` (NUMBER) – User who created record
- `IN_CLOB_ITEM` (CLOB)

## Synonyms
- opera (weight 4.789999999999991)