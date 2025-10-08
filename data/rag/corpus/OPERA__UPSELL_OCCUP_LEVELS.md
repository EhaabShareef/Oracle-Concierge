# OPERA.UPSELL_OCCUP_LEVELS

## Columns
- `FROM_OCCUP` (NUMBER) **NOT NULL** – Bucket's minimum occupancy
- `TO_OCCUP` (NUMBER) **NOT NULL** – Bucket's maximum occupancy
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – Resort code
- `LEVEL_ID` (NUMBER) **NOT NULL** – Internal tier id

## Synonyms
- opera (weight 4.789999999999991)