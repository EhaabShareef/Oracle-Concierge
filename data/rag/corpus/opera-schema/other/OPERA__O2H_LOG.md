# OPERA.O2H_LOG

## Columns
- `MIGRATION_ID` (VARCHAR2) **NOT NULL** – Migration ID relates to O2H_MIGRATIONS table.
- `LOG_LINE` (NUMBER) **NOT NULL** – Sequential order of the entry.
- `ENTRY_TIME` (DATE) **NOT NULL** – Date and time stamp.
- `LOG_TXT` (CLOB) – Log text.
- `DURATION` (NUMBER) – Duration (in seconds)
- `ROWS_PROCESSED` (NUMBER) – Number of rows affected.
- `ROWS_FAILED` (NUMBER) – Number of rows that could not be migrated.
- `LOG_LEVEL` (NUMBER) – Log level.

## Synonyms
- opera (weight 4.789999999999991)