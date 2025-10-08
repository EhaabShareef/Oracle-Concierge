# OPERA.RA_UPD_TAB_TASKS

## Columns
- `TABLE_NAME` (VARCHAR2) – Name of the table affected by this task.
- `STATEMENT` (CLOB) – Statement to execute.
- `STATUS` (VARCHAR2) – Task status ( FINISHED, etc. )
- `CHUNKING_SQL` (CLOB) – Statement used to chunk rows.
- `PRIORITY` (NUMBER) – Task priority; determines the processing order ( 1 should be used only for critical O2H tasks )
- `TASK_TYPE` (VARCHAR2) – Task Type ( PARALLEL, SERIAL, etc. )
- `INSERT_DATE` (DATE) **NOT NULL** – The date when the record was inserted.
- `START_DATE` (DATE) – Date/Time when the task started.
- `END_DATE` (DATE) – Date/Time when the task completed.
- `TASK_ID` (VARCHAR2) **NOT NULL** – Task ID.
- `PARALLEL_LEVEL` (NUMBER) – Level of parallelism ( NULL is the default level )

## Synonyms
- opera (weight 4.789999999999991)