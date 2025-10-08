# OPERA.AR$_NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – PK: Internal Note ID
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `ACCOUNT_CODE` (NUMBER) **NOT NULL** – Internal numeric ID of the AR Account
- `NOTE_CODE` (VARCHAR2) – Indicates the type of note
- `NOTE_TITLE` (VARCHAR2) – Title of the note
- `NOTES` (VARCHAR2) – The actual note
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that creatred the record.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INTERNAL_YN` (VARCHAR2) – Identifies the note as Internal.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR$_NOTES.RESORT **constraint** OPERA.AR$_ACCOUNT.RESORT (confidence 0.9)
- OPERA.AR$_NOTES.ACCOUNT_CODE **constraint** OPERA.AR$_ACCOUNT.ACCOUNT_CODE (confidence 0.9)