# OPERA.RESORT$NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Primary Key
- `RESORT` (VARCHAR2) **NOT NULL** – Resort Code for these notes
- `NOTE_CODE` (VARCHAR2) – Note Code
- `NOTE_TITLE` (VARCHAR2) – Note Title
- `INTERNAL_YN` (VARCHAR2) – Internal Notes Y/N
- `NOTES` (VARCHAR2) – Notes
- `LAPTOP_CHANGE` (NUMBER)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT$NOTES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)