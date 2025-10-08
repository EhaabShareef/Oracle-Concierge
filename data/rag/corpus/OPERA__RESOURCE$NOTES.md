# OPERA.RESOURCE$NOTES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `NOTE_ID` (NUMBER) **NOT NULL** – Note ID
- `RESOURCE_ID` (NUMBER) **NOT NULL** – Resource ID
- `RESOURCE_TYPE` (VARCHAR2) **NOT NULL** – Resource Type: MENU, ITEM, SPACE
- `NOTE_TITLE` (VARCHAR2) – Note Title
- `NOTES` (VARCHAR2) – Note Text
- `INTERNAL_YN` (VARCHAR2) – Internal Note ?
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `ORDER_BY` (NUMBER) – Stores the sequence in which resource notes should be displayed or printed.
- `MANUAL_ADD_YN` (VARCHAR2) – Indicates if the note was manually added by the user.
- `UPDATE_DATE` (DATE) – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESOURCE$NOTES.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)