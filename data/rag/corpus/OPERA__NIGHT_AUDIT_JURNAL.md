# OPERA.NIGHT_AUDIT_JURNAL

## Columns
- `MODULE_ID` (NUMBER) – Module Id.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the Resort.
- `JOB_NAME` (VARCHAR2) **NOT NULL** – Name of the Job.
- `ITERATION` (NUMBER) **NOT NULL** – Indicates the no. of times the Job is running.
- `SYS_JOB_ID` (NUMBER) **NOT NULL** – Internal number to identify the job.
- `START_TIME` (DATE) **NOT NULL** – Start time of the Job.
- `END_TIME` (DATE) – End time of the Job.
- `RUN_BY_USER_ID` (NUMBER) **NOT NULL** – User Id.
- `STATUS` (VARCHAR2) **NOT NULL** – Current status of the job.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)