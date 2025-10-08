# OPERA.OSG_LATEST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Stores a specific property code or  _GLOBAL.
- `DOCUMENT_TYPE` (VARCHAR2) **NOT NULL** – Document type, for example: FOLIO.
- `LAST` (VARCHAR2) – The most recent information generated for this document type.
- `LAST_KV` (VARCHAR2) – The version number used for the generation.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_TS` (TIMESTAMP(6)) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user that updated the record.
- `LAST_BUSINESS_DATE` (DATE) – Business Date during the most recent generation.

## Synonyms
- opera (weight 4.789999999999991)