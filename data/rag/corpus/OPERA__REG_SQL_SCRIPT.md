# OPERA.REG_SQL_SCRIPT

## Columns
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `RUN_COUNTER` (NUMBER) – Number of executions of this script.
- `OPERA_VERSION` (VARCHAR2) – The target OPERA version this script updates.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `SCRIPT_NAME` (VARCHAR2) **NOT NULL** – Name of the script.
- `EPATCHLEVEL` (VARCHAR2) – The target OPERA interim patch level this script updates.

## Synonyms
- opera (weight 4.789999999999991)