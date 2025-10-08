# OPERA.SC$PKG_EVENT_NOTES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PKG_EV_ID` (NUMBER) **NOT NULL** – Event ID.
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note ID.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Note Code.
- `NOTE_TITLE` (VARCHAR2) – Note Title.
- `NOTES` (VARCHAR2) **NOT NULL** – Note Text.
- `INTERNAL_YN` (VARCHAR2) – Internal Note.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_EVENT_NOTES.PKG_EV_ID **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)