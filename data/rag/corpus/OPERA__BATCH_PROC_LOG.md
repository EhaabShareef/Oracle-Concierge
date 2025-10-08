# OPERA.BATCH_PROC_LOG

## Columns
- `PROC_ID` (VARCHAR2) **NOT NULL** – Unique ID for running procedure or text ''FAILED'' if procedure never started.
- `LOG_LINE` (NUMBER) **NOT NULL** – Sequence of log entries for a particular proc_id.
- `ENTRY_TIME` (VARCHAR2) **NOT NULL** – Entry time in format YY-MM-DD HH24:MI:SS-CC (microseconds).
- `LOG_TXT` (VARCHAR2) – Log Text.

## Synonyms
- opera (weight 4.789999999999991)