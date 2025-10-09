# OPERA.AR_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Internal number to identify the action.
- `ACTION_TYPE` (VARCHAR2) – Type of the action performed on the account.
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of what has been altered.
- `MACHINE` (VARCHAR2) – Name of the machine along with the domain.
- `TERMINAL` (VARCHAR2) – Name of the terminal.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `RESORT` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.

## Synonyms
- opera (weight 4.789999999999991)