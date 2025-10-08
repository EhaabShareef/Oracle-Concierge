# OPERA.MAIL_QUERY_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID (PK)
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type.
- `ACTION_DESC` (CLOB) – Description of the change that occurred.
- `QUERY_ID` (NUMBER) **NOT NULL** – QUERY_ID or HITLIST_ID.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `MODULE` (VARCHAR2) – Module name that triggered the change.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)