# OPERA.SOCIAL_MEDIA_POSTING_ACTION

## Columns
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal action id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `POST_SEQUENCE` (NUMBER) **NOT NULL** – Internal Posting id.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action performed
- `MACHINE` (VARCHAR2) – Workstation name where action was created.
- `TERMINAL` (VARCHAR2) – Terminal name
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action
- `BUSINESS_DATE` (DATE) – The business date when the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `MODULE` (VARCHAR2) – The form where the action took place. This will give information during analysis.

## Synonyms
- opera (weight 4.789999999999991)