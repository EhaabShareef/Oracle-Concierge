# OPERA.RATE_BUCKETS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_BUCKET_CODE` (VARCHAR2) **NOT NULL** – Yield Managment rate bucket
- `DESCRIPTION` (VARCHAR2) – Description of the bucket
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_HEADER.RESORT **constraint** OPERA.RATE_BUCKETS.RESORT (confidence 0.9)
- OPERA.RATE_HEADER.RATE_BUCKET **constraint** OPERA.RATE_BUCKETS.RATE_BUCKET_CODE (confidence 0.9)