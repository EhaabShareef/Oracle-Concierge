# OPERA.POST_UPGRADE_TASKS

## Columns
- `TASK_ID` (VARCHAR2) **NOT NULL** – Task ID.
- `DESCRIPTION` (VARCHAR2) – Task Description.
- `TASK_TYPE` (VARCHAR2) – Task Type ( PARALLEL, SERIAL, etc. )
- `TABLE_NAME` (VARCHAR2) – Name of the table affected by this task.
- `STATEMENT` (CLOB) – Statement to execute.
- `DEPENDS_ON` (VARCHAR2) – Task ID of the task that needs to be completed prior to this task.
- `STATUS` (VARCHAR2) – Task status ( FINISHED, etc. )
- `START_DATE` (DATE) – Date/Time when the task started.
- `END_DATE` (DATE) – Date/Time when the task completed.
- `PRIORITY` (NUMBER) – Task priority; determines the processing order ( 1 should be used only for critical O2H tasks )
- `PARALLEL_LEVEL` (NUMBER) – Level of parallelism ( NULL is the default level )
- `TASK_USAGE` (VARCHAR2) – For future use.
- `CHUNKING_SQL` (CLOB) – Statement used to chunk rows.
- `INSERT_DATE` (DATE) **NOT NULL** – The date when the record was inserted.
- `ASP_FLAG` (VARCHAR2) – It runs in BOTH or null: both ASP and non-ASP; ASP: ASP only; NON-ASP: non-ASP only.

## Synonyms
- opera (weight 4.789999999999991)