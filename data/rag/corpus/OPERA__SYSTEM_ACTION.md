# OPERA.SYSTEM_ACTION

## Columns
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type.
- `ACTION_DESCRIPTION` (VARCHAR2) – Action Description.
- `MODULE_TYPE` (VARCHAR2) **NOT NULL** – Internal module type for user log.
- `TERMINAL` (VARCHAR2) – Action initiated Terminal Name.
- `MACHINE` (VARCHAR2) – Action initiated Machine Name.
- `RESORT` (VARCHAR2) – Property initialized to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `INSERT_DATE` (DATE) **NOT NULL** – System date of the transaction.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed this transaction.
- `ACTION_DESCRIPTION_FULL` (CLOB) – The full action description.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal Action ID number.

## Synonyms
- opera (weight 4.789999999999991)