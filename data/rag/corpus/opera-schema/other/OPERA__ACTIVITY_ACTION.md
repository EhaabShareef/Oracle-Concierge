# OPERA.ACTIVITY_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID (PK)
- `ACTION_DESC` (VARCHAR2) – Description of the change that occurred.
- `ACTIVITY_ID` (NUMBER) **NOT NULL** – Activity ID that logs the changes.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this activity belongs to.
- `MODULE` (VARCHAR2) – Module name that triggered the change.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type like �NEW_CAMPAIGN�,�UPDATE_CAMPAIGN� etc.

## Synonyms
- opera (weight 4.789999999999991)