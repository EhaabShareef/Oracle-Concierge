# OPERA.SC$TABLES

## Columns
- `TABLENAME` (VARCHAR2) **NOT NULL** – Real Table or View Name
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Holds Language code
- `DISPLAY_NAME` (VARCHAR2) – Translated Name which will be used for display purpose
- `SYSTEM_YN` (VARCHAR2) – System Specific Y/N
- `OBJ_TYPE` (VARCHAR2) – Object Type
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when the record was inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when the record was Updated

## Synonyms
- opera (weight 4.789999999999991)