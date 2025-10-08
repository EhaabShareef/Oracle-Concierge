# OPERA.RESORT_EXCLUSIVE_PREFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for the user defined group.
- `INACTIVE_DATE` (DATE) – Date the record was set to inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `ORDER_BY` (NUMBER) – Display sequence for the resort exclusive preference group.
- `GROUP_CODE` (VARCHAR2) **NOT NULL** – User Defined code for each group of mutually exclusive preference codes.

## Synonyms
- opera (weight 4.789999999999991)