# OPERA.BONUS_CHECK

## Columns
- `BONUS_CHECK_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `BONUS_CHECK_TYPE` (VARCHAR2) **NOT NULL** – The type of bonus check.
- `BONUS_CHECK_NUMBER` (VARCHAR2) **NOT NULL** – Bonus Check Number.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)