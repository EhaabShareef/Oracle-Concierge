# OPERA.MEMBERSHIP_TRX_BUCKET

## Columns
- `BUCKET_ID` (NUMBER) **NOT NULL** – Internal id for the bucket.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name id.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Link to membership points.
- `MEMBERSHIP_POINTS_SEQNO` (NUMBER) – Link to membership points.
- `CHAIN_CODE` (VARCHAR2) – Link to membership points.
- `MAX_BUCKET_SIZE` (NUMBER) – Maximum quantity bucket can contain.
- `BUCKET_TYPE` (VARCHAR2) – Award / Tier type of bucket.
- `BUCKET_STATUS` (VARCHAR2) – Status of the bucket. OPEN/CLOSED
- `INSERT_USER` (NUMBER) – User that created the record.
- `INSERT_DATE` (DATE) – Date of insert.
- `UPDATE_DATE` (DATE) – Date of last update.
- `BUCKET_TRX_ID` (NUMBER) – Transaction id which filled the bucket.
- `UPDATE_USER` (NUMBER) – User that last uplated the record.

## Synonyms
- opera (weight 4.789999999999991)