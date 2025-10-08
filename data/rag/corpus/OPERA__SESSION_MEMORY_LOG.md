# OPERA.SESSION_MEMORY_LOG

## Columns
- `SML_SEQNO` (NUMBER) **NOT NULL** – PK SEQUENCE
- `SID` (NUMBER) **NOT NULL** – Session ID number
- `AUDSID` (NUMBER) **NOT NULL** – Unique number for Session identifier
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Form Name the application is running
- `UGA_MEMORY` (NUMBER) – User Global Area Memory consumption
- `PGA_MEMORY` (NUMBER) – Private Global Area Memory consumption
- `TERMINAL` (VARCHAR2) – User Terminal
- `RESORT` (VARCHAR2) – Resort the record belongs to
- `MODULE_INFO` (VARCHAR2) – Module Info from v$session
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created
- `INSERT_USER` (NUMBER) – Application user
- `APP_PRIV_MEMORY` (NUMBER) – Application Server Private Memory in bytes.
- `APP_PRIV_MEMORY_PEAK` (NUMBER) – Application Server Private Memory Peak in bytes.
- `INSTANCE_ID` (NUMBER) – Instance ID for the session.
- `PGA_MEMORY_DIFF` (NUMBER)
- `DIFF_BUFFER_GETS` (NUMBER) – PGA Memory difference for an action.
- `CHAR_INSERT_DATE` (VARCHAR2) – Stores formatted date value field in Millisecs.
- `APP_MEMORY` (NUMBER) – Application Server Memory in Bytes for the PID.
- `BUFFER_GETS` (NUMBER) – Buffer Gets for the Process/Session in Bytes.
- `TRANSACTION_INFO_TEXT` (VARCHAR2) – Info Text to store any additional information related to the action/event/transaction.
- `PROCESS_INFO` (VARCHAR2) – Contain information related to the session.  Values contain INST_ID:AUDSID:PROCESS.

## Synonyms
- opera (weight 4.789999999999991)