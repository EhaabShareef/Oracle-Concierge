# OPERA.FOLIO_PURGE_PROCESS

> Contains process details of what has completed during the purge. This is used when restarting the process and checking for any currently running purges

## Columns
- `DESCRIPTION` (VARCHAR2) – Description of the current process
- `PURGE_DATE` (DATE) **NOT NULL** – Date purge was run
- `PURGE_STATUS` (VARCHAR2) – Current status of process.  Values are 'FAILED' or 'PASSED'
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `PURGE_PID` (NUMBER) **NOT NULL** – Process ID used by the form to identify the stage of the purge

## Synonyms
- opera (weight 4.789999999999991)