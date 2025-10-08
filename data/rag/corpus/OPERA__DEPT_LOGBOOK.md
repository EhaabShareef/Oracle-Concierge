# OPERA.DEPT_LOGBOOK

## Columns
- `LOGBOOK_ID` (NUMBER) **NOT NULL** – Unique Logbook ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department ID.
- `LOG_DATE` (DATE) **NOT NULL** – Log Date.
- `LOG_TEXT` (VARCHAR2) **NOT NULL** – Log Text.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DEPT_LOGBOOK.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.DEPT_LOGBOOK.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.DEPT_LOGBOOK.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)