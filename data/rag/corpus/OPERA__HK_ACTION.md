# OPERA.HK_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Internal action id
- `HK_MODULE_ID` (VARCHAR2) **NOT NULL** – Internal id
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action performed
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `ACTION_DESC` (VARCHAR2) – Description of the action
- `MACHINE` (VARCHAR2) – Workstation name where action was created
- `TERMINAL` (VARCHAR2) – Terminal name
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `ROOM` (VARCHAR2) – Room number for the action that was performed
- `REPAIR_SEQ` (NUMBER) – Intenal sequence number

## Synonyms
- opera (weight 4.789999999999991)