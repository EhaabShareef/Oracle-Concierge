# OPERA.CATERING_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action ID.
- `ACTION_DESC` (VARCHAR2) – Action Description.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `EVENT_ID` (NUMBER) **NOT NULL** – Catering Event ID that logs the changes.
- `MODULE` (VARCHAR2) – Module name that triggered the change.
- `MACHINE` (VARCHAR2) – Machine from where the action was performed.
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action that this record corresponds to.

## Synonyms
- opera (weight 4.789999999999991)