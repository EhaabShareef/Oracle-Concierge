# OPERA.RESET_DATA_JRNL

## Columns
- `OBJECT_NAME` (VARCHAR2) – Name of the object .
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATED_BY` (NUMBER) – User ID updated.
- `OBJECT_TYPE` (VARCHAR2) – Type of object  1.CONSTRAINT 2.TABLE.
- `ACTION` (VARCHAR2) – Types of action: e.g., 1.DISABLING    2.TRUNCATING  3. ENABLING.
- `ERROR_NUMBER` (VARCHAR2) – Oracle Error Number occurred during the reset data process.
- `ERROR_DESCRIPTION` (VARCHAR2) – Oracle Error Description for the error occurred during the reset data process.
- `RESET_TABLE_SEQNO` (NUMBER) – Seq No which shows the order that reset was performed.
- `WORKSTATION_ID` (VARCHAR2) – Records the user's terminal ID that activated reset_data.
- `STATUS` (VARCHAR2) – 2 Status of the operations 1. Enabling Constraints,  2. Disabling Constraints, 3. Truncating Table TRUNCATED SUCCESSFULLY  and FAILED.

## Synonyms
- opera (weight 4.789999999999991)