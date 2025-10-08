# OPERA.STAGE_PROFILE_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action performed.
- `ACTION_DESC` (VARCHAR2) **NOT NULL** – Description of the change that occurred.
- `PROFILE_ID` (NUMBER) **NOT NULL** – Property Profile ID (RESORT_NAME_ID) that logs the changes.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `MODULE` (VARCHAR2) – The form where the action took place. This will give information during analysis.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)