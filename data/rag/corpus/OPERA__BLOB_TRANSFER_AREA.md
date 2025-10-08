# OPERA.BLOB_TRANSFER_AREA

## Columns
- `BLOB_ID` (NUMBER) **NOT NULL** – Unique ID from Sequence. PK.
- `BLOB_ITEM` (BLOB) – Temporarily holds the contents of a file being transferred to file system.
- `INSERT_DATE` (DATE) – The date this record was created.
- `FILE_NAME` (VARCHAR2) – Uploaded file name.
- `CLOB_ITEM` (CLOB) – Character File Content.

## Synonyms
- opera (weight 4.789999999999991)