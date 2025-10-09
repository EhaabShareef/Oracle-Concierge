# OPERA.RESET_DATA

## Columns
- `RESORT_COLUMN_NAME` (VARCHAR2) – The name of the colum that holds the resort
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INCLUDE_YN` (VARCHAR2) – 'Y' - can   truncate this table'N' - Shouldn't truncate this table.
- `DESCRIPTION` (VARCHAR2) – Description of the table as to know what details it consists of.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Name of the table whose data can be truncated as part of Reset Data Process.
- `RESORT_RESET_FILTER` (VARCHAR2) – Filter used to delete records during a RESORT level reset. When NOT NULL the RESORT_COLUMN_NAME will be ignored.

## Synonyms
- opera (weight 4.789999999999991)