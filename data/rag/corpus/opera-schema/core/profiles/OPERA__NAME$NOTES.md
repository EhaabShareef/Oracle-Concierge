# OPERA.NAME$NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Primary Key for the Table
- `NAME_ID` (NUMBER) **NOT NULL** – Parent Name_id refers Name table.
- `NOTE_CODE` (VARCHAR2) – Indicates the Type of Note.
- `NOTE_TITLE` (VARCHAR2) – Title of the Note
- `NOTES` (VARCHAR2) – The actual Note.
- `LAPTOP_CHANGE` (NUMBER) – Indicator for Laptop change.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `RESORT` (VARCHAR2)
- `CONFIDENTIAL_YN` (VARCHAR2)
- `ACTION_TYPE` (VARCHAR2)
- `ACTION_DUE_DATE` (DATE)
- `INACTIVE_DATE` (DATE) – Inactive date of the record. This indicates that record is no longer in use and can be purged in by purge routine.
- `EXTERNAL_NOTE_ID` (VARCHAR2) – Unique ID in External System.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `INTERNAL_YN` (VARCHAR2) – Indicates if this note should be shown to guest. Future use.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$NOTES.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)