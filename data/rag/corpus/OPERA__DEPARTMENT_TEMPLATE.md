# OPERA.DEPARTMENT_TEMPLATE

## Columns
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department code
- `DEPT_NAME` (VARCHAR2) **NOT NULL** – Description of the department
- `DEPT_MANAGER_PAGER` (VARCHAR2) – Pager number of department manager
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)