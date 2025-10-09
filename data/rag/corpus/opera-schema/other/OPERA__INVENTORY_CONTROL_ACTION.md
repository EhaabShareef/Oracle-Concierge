# OPERA.INVENTORY_CONTROL_ACTION

## Columns
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal id
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `MACHINE` (VARCHAR2) **NOT NULL** – Machine name where action occurred
- `TERMINAL` (VARCHAR2) **NOT NULL** – Terminal id the action occurred
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action
- `START_LIMIT_ID` (NUMBER) – Internal
- `END_LIMIT_ID` (NUMBER) – Internal
- `RESORT` (VARCHAR2) – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)