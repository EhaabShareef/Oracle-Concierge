# OPERA.FB$AGENDA_NOTES

## Columns
- `FBA_ID` (NUMBER) **NOT NULL** – FB Agenda ID this note is linked to
- `NOTE_ID` (NUMBER) **NOT NULL** – Unqiue Note ID (PK)
- `NOTE_CODE` (VARCHAR2) – Note Code, identifies Note Type
- `INTERNAL_YN` (VARCHAR2) – Internal Note if Y
- `NOTE_TITLE` (VARCHAR2) – Note Title
- `NOTES` (VARCHAR2) – Note Content
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FB$AGENDA_NOTES.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)