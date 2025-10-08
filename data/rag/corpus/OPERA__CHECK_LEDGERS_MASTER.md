# OPERA.CHECK_LEDGERS_MASTER

> This is the master log table that will contain records generated using imbalance analysis.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the log entry was originated.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `LOG_ID` (VARCHAR2) **NOT NULL** – Log Identifier.
- `LOG_DESC` (VARCHAR2) **NOT NULL** – Log Identifier description.
- `LOG_SEQ_NO` (NUMBER) **NOT NULL** – Oracle sequence used to identify the row.
- `DATE_OF_OPERATION` (DATE) **NOT NULL** – Date of operation.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the Fiscal Operation.

## Synonyms
- opera (weight 4.789999999999991)