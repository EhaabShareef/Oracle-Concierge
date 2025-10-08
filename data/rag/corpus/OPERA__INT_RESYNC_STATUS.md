# OPERA.INT_RESYNC_STATUS

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary key generated from sequence.
- `INTERFACE` (VARCHAR2) **NOT NULL** – Interface ID.
- `PMS_RESORT` (VARCHAR2) **NOT NULL** – Resort ID used in PMS.
- `MODULE` (VARCHAR2) **NOT NULL** – Name of the module (Reservation, Profile, etc).
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the resync process.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `PROCESSED` (NUMBER) – Number of processed messages.
- `FAILED` (NUMBER) – Number of failed messages.
- `REMARKS` (VARCHAR2) – Remarks, if any.
- `TOTAL` (NUMBER) – Total number of records to resync
- `SID` (NUMBER) – Session ID (v$session.sid) of the resyncing process
- `SERIAL_NO` (NUMBER) – Serial no (v$session.serial#) of the resyncing process
- `INST_ID` (NUMBER) – Instance ID (gv$session.inst_id) of the resyncing process

## Synonyms
- opera (weight 4.789999999999991)