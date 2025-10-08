# OPERA.BUSINESS$PROFILE_NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Primary Id
- `PROFILE_ID` (NUMBER) **NOT NULL** – Profile Id
- `NOTE_CODE` (VARCHAR2) – Note Code
- `NOTE_TITLE` (VARCHAR2) – Title of the Note
- `INTERNAL_YN` (VARCHAR2) – Represent note code is Internal or not
- `NOTES` (VARCHAR2) – Exact Comments or notes
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize changes with Laptop
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_NOTES.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)