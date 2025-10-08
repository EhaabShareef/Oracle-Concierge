# OPERA.LM_FEATURE_TYPES

## Columns
- `FEATURE_TYPE` (VARCHAR2) **NOT NULL** – Feature Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `FEATURE_DESC` (VARCHAR2) **NOT NULL** – Feature Description.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `USE_LEVEL_YN` (VARCHAR2) **NOT NULL** – Indicates if the Level will be used with the Features of this Type.

## Synonyms
- opera (weight 4.789999999999991)