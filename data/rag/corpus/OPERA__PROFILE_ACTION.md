# OPERA.PROFILE_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Primary Key.
- `ACTION_TYPE` (VARCHAR2) – Action Type.
- `ACTION_DESCRIPTION` (VARCHAR2) – Detailed description of the action performed during that transaction.
- `MACHINE` (VARCHAR2) – Machine name in which the action is performed.
- `NAME_ID` (NUMBER) – Profile for which the changes been done.
- `TERMINAL` (VARCHAR2) – Terminal in which the action is performed.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.

## Synonyms
- opera (weight 4.789999999999991)