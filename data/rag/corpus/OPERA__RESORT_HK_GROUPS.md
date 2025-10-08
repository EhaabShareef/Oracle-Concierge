# OPERA.RESORT_HK_GROUPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `GROUP_CODE` (VARCHAR2) **NOT NULL** – Unique code for housekeeping group.
- `GROUP_TYPE` (VARCHAR2) **NOT NULL** – Housekeeping group type: [B]uilding Group, [S]ection Group
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Housekeeping group description.
- `ORDER_BY` (NUMBER) – Display sequence when task assignment is automcatically broken out by Business/Section Group.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `TARGET_CREDITS` (NUMBER) – Target Credit for each task Sheet when auto task assignment is broken out per Business/Section Group.

## Synonyms
- opera (weight 4.789999999999991)