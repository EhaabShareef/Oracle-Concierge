# OPERA.LMI_ACTIONS

## Columns
- `IMPORT_ID` (NUMBER) **NOT NULL** – The import id for which this action is recorded
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date when this action was performed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who performed this action.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – The type of action performed.
- `ACTION_DESCRIPTION` (VARCHAR2) – The description of action performed.
- `IP_ADDRESS` (VARCHAR2) – The ip address from which action was performed.

## Synonyms
- opera (weight 4.789999999999991)