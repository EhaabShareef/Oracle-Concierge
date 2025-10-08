# OPERA.RATE_GROUP

## Columns
- `GROUP_CODE` (VARCHAR2) **NOT NULL** – The rate group that the rate_code belongs to.
- `GROUP_DESC` (VARCHAR2) – Group code description
- `ROD_BASED_YN` (VARCHAR2) – Is the group code rate of day based
- `INACTIVE_DATE` (DATE)
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)