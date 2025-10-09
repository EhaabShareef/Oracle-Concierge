# OPERA.REQUEST_DEFINITION

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Internal Key to identify the request.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DESCRIPTION` (VARCHAR2) – User description of request definition.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)