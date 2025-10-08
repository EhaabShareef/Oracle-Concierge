# OPERA.BM_ACTIONS

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID (PK)
- `ACTION_DESC` (VARCHAR2) – Description of the change that occurred.
- `NAME_ID` (NUMBER) – Account name_id.
- `CONTRACT_ID` (NUMBER) – Contract ID.
- `STATEMENT_ID` (NUMBER) – Statement ID.
- `SEQ` (NUMBER) – SEQ column from bm_contract_elements or bm_statement_details tables.
- `MODULE` (VARCHAR2) – Module name that triggered the change.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type like �NEW_ACCOUNT�,�UPDATE_ACCOUNT� etc.

## Synonyms
- opera (weight 4.789999999999991)