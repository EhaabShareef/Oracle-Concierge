# OPERA.GPMS_NOC_LOG

## Columns
- `RESORT` (VARCHAR2) – Property code; used to find the matching reservation in OPERA.
- `PROC_ID` (VARCHAR2) – Name of the process that created this log entry (PROCESS_PAYMENT, PROCESS_ROOM, etc.)
- `PROC_STEP` (VARCHAR2) – Description of the process step that created this log entry.
- `PROC_SEQ_NO` (NUMBER) – Sequence number of the log entry.
- `LOG_TEXT` (VARCHAR2) – Log Text.
- `LOG_LEVEL` (NUMBER) – Log level with which this log entry was created (as defined in package OPERA_LOG)
- `INSERT_DATE` (TIMESTAMP(6)) – The system date when the record was created.
- `PROC_ITERATION` (NUMBER) – Indicates the Iteration of the Process Cycle.

## Synonyms
- opera (weight 4.789999999999991)