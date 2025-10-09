# OPERA.BUCKET_REDEMPTION_CODES

> Bucket Redemption Codes.

## Columns
- `CODE` (VARCHAR2) **NOT NULL** – User defined Bucket Code.
- `DESCRIPTION` (VARCHAR2) – Description of the Bucket Redemption code.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – OPERA transaction code linked to this bucket redemption code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)