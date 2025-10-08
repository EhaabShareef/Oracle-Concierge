# OPERA.BUSINESS$PROFILE_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type like 'NEW POTENTIAL', etc.
- `ACTION_DESC` (VARCHAR2) **NOT NULL** – Description of the change that occurred.
- `PROFILE_ID` (NUMBER) **NOT NULL** – Business Profile ID that logs the changes.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `MODULE` (VARCHAR2) – Module name that triggered the change.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)