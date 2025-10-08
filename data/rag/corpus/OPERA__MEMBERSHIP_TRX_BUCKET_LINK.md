# OPERA.MEMBERSHIP_TRX_BUCKET_LINK

## Columns
- `BUCKET_ID` (NUMBER) **NOT NULL** – Link to bucket id.
- `MEMBERSHIP_TRX_ID` (NUMBER) **NOT NULL** – Link to transaction id.
- `BUCKET_QUANTITY` (NUMBER) **NOT NULL** – Bucket quantity.
- `INSERT_DATE` (DATE) **NOT NULL** – User that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created the record.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)