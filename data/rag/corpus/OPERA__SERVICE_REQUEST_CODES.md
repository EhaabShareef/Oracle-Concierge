# OPERA.SERVICE_REQUEST_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `SERVICE_REQUEST_CODE` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for the code.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `EDITABLE_YN` (VARCHAR2) – Indicates if this record is editable.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Links to DEPARTMENT.DEPT_ID.

## Synonyms
- opera (weight 4.789999999999991)