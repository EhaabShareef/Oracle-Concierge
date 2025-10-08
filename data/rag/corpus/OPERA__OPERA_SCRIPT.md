# OPERA.OPERA_SCRIPT

## Columns
- `SCRIPT_TEXT` (VARCHAR2) – HTML closing script text.
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Script Language.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `SCRIPT_TEXT_CLOB` (CLOB) – Store complex HTML types
- `SCRIPT_ID` (NUMBER) **NOT NULL** – Closing script ID.
- `SCRIPT_TYPE` (VARCHAR2) – Script Type. (e.g. [SMS] for SMS script and [RESV] for Closing Script)

## Synonyms
- opera (weight 4.789999999999991)