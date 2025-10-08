# OPERA.OPERA_LOCKS

## Columns
- `INST_ID` (NUMBER) **NOT NULL** – Links to GV$SESSION.INST_ID
- `AUDSID` (NUMBER) **NOT NULL** – Links to GV$SESSION.AUDSID
- `SID` (NUMBER) – Links to GV$SESSION.SID
- `SERIAL#` (NUMBER) – Links to GV$SESSION.SERIAL#
- `KEY_VALUE1` (VARCHAR2) **NOT NULL** – Value of key column in the table.
- `KEY_VALUE2` (VARCHAR2) – Used for tables with composite keys.
- `KEY_VALUE3` (VARCHAR2) – Used for tables with composite keys.
- `KEY_VALUE4` (VARCHAR2) – Used for tables with composite keys.
- `INSERT_DATE` (DATE) **NOT NULL** – Date/Time this record was inserted.
- `LOCK_ID` (NUMBER) – Synthetic Key based on the sequence OPERA_LOCK_SEQNO.
- `LOCK_MODE` (VARCHAR2) – The type of Lock requested for this record. Values can be NULL, SHARED or EXCLUSIVE
- `USER_ID` (NUMBER) – The OPERA User ID of the user who holds the lock.
- `TIME_TO_KEEP_LOCK` (NUMBER) – The number of seconds this lock should be valid for.
- `LOCK_TXN_ID` (VARCHAR2) – ID of the transaction that owns current lock, used to identify the tracking records to clear when transaction completes.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table that is locked .
- `STATELESS_YN` (VARCHAR2) – Indicates the state of the lock, Y for stateless, H for physical (hard) lock, null (think as N) for the original uncategorized locks.

## Synonyms
- opera (weight 4.789999999999991)