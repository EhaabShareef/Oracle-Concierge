# OPERA.SC$RESOURCE_NOTES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note ID.
- `RESOURCE_ID` (NUMBER) **NOT NULL** – Resource ID.
- `NOTE_TITLE` (VARCHAR2) – Note Title.
- `NOTES` (VARCHAR2) **NOT NULL** – Note Text.
- `INTERNAL_YN` (VARCHAR2) – Internal Note.
- `ORDER_BY` (NUMBER) – User defined display and printing sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `RESOURCE_TYPE` (NUMBER) **NOT NULL** – Resource Type: 1 for Item, 2 for Menu and 3 for Function Space.

## Synonyms
- opera (weight 4.789999999999991)