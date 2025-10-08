# OPERA.INT_JOB_PARAMETERS

## Columns
- `JOBSEQNO` (NUMBER) **NOT NULL** – Primary key generated from sequence
- `JOBID` (NUMBER) – ID of the dbms job
- `PROCEDURENAME` (VARCHAR2) – Name of the program module to execute to handle this interface
- `INTERFACEID` (VARCHAR2) – Interface ID
- `PMSRESORT` (VARCHAR2) – Resort ID used in PMS
- `CRSRESORT` (VARCHAR2) – Resort ID used in external systems
- `STATUS` (VARCHAR2) – Status of the job
- `TERMINAL` (VARCHAR2) – Terminal where the process runs if it is not a dbms_job
- `SCHEMANAME` (VARCHAR2) – Schema where the job runs

## Synonyms
- opera (weight 4.789999999999991)