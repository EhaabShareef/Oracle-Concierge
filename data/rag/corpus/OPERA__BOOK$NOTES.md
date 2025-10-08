# OPERA.BOOK$NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block id
- `NOTE_CODE` (VARCHAR2) – Note code
- `NOTE_TITLE` (VARCHAR2) – Note title
- `NOTES` (VARCHAR2) – Notes
- `LAPTOP_CHANGE` (NUMBER) – Laptop change id
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `LEAD_NOTE_YN` (VARCHAR2) – Identifies a Lead Note Type.
- `MASTER_NOTE_ID` (NUMBER) – Foreign Key on book$notes.note_id.
- `EXTERNAL_ID` (NUMBER) – Contains the external Note ID from Central.
- `INACTIVE_DATE` (DATE) – Date this record was inactivated.
- `INTERNAL_YN` (VARCHAR2) – Internal note Y/N. Internal notes will not leave the property via Interface.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOOK$NOTES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.BOOK$NOTES.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)