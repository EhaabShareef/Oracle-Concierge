# OPERA.CUSTOM_PROCESS_STATUS

## Columns
- `BUSINESS_DATE` (DATE) **NOT NULL** – The business date of the process implementation.
- `PROCESS_NAME` (VARCHAR2) **NOT NULL** – The name of the process executed.
- `PROCESS_STATUS` (VARCHAR2) – The process status: RUNNING, FAILED, SUCCESS.
- `PROCESS_MESSAGE` (VARCHAR2) – Error message or Success Message.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `RETRY_COUNT` (NUMBER) – The number of times this process was run.
- `INSERT_DATE` (DATE) – The date this record was created.
- `RESORT` (VARCHAR2) **NOT NULL** – The property where this process was implemented.
- `LAST_PROCESSED_DATE` (DATE) – Last date of process execution in case of retry.

## Synonyms
- opera (weight 4.789999999999991)