# OXI.INT_PURGE_SETUP

> Table to store purge setup of external objects such as files

## Columns
- `PURGE_ID` (NUMBER) **NOT NULL** – Primary key. Generated using LOG_SEQNO sequence
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface id
- `PURGE_TYPE` (VARCHAR2) **NOT NULL** – System on which this purge record is applied such as FILE_SYSTEM
- `RETENTION_DAYS` (NUMBER) **NOT NULL** – Number of days elapse before purging the object
- `PURGE_SPEC` (VARCHAR2) **NOT NULL** – Full specification of purge clause such as D:\Backup\*.xml
- `NEXT_DATE` (DATE) **NOT NULL** – Date and time of next invocation of this purge process
- `FREQUENCY_DAYS` (NUMBER) **NOT NULL** – How often this purge operation is executed
- `INACTIVE_DATE` (DATE) – Date and time when this purge record is deactivated
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user
- `LAST_START_TIME` (DATE) – Date and time when last purge was started
- `LAST_END_TIME` (DATE) – Date and time when last purge was completed
- `LAST_PURGE_DETAILS` (VARCHAR2) – Details of last purge operation

## Synonyms
- opera (weight 4.789999999999991)