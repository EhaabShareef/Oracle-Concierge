# OPERA.CHECK_LEDGERS_FIXES

> This is the detail table with records generated during imbalance fixes.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the log entry was originated.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `LOG_OPERATION_SEQ_NO` (NUMBER) **NOT NULL** – Oracle sequence used to reference the row from CHECK_LEDGERS_OPERATIONS table.
- `LOG_FIX_SEQ_NO` (NUMBER) **NOT NULL** – Oracle sequence incremented by the API.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table name.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – Name of the table column.
- `OLD_VALUE` (VARCHAR2) – Old value of the column.
- `NEW_VALUE` (VARCHAR2) – New value of the column.
- `DATE_OF_OPERATION` (DATE) **NOT NULL** – Date of operation.

## Synonyms
- opera (weight 4.789999999999991)