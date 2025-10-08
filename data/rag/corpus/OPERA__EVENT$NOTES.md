# OPERA.EVENT$NOTES

## Columns
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note id
- `NOTE_CODE` (VARCHAR2) – Note Code
- `INTERNAL_YN` (VARCHAR2) – Internal Note
- `NOTE_TITLE` (VARCHAR2) – Note Title
- `NOTES` (VARCHAR2) – Note Text
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `ORDER_BY` (NUMBER) – Display and Printing Sequence.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$NOTES.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)