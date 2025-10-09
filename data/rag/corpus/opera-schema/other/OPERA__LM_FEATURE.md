# OPERA.LM_FEATURE

## Columns
- `FEATURE` (VARCHAR2) **NOT NULL** – Feature Code.
- `FEATURE_TYPE` (VARCHAR2) **NOT NULL** – Feature Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `FEATURE_DESC` (VARCHAR2) – Feature Description.
- `FEATURE_LONG_DESC` (VARCHAR2) – Feature Long Description.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)