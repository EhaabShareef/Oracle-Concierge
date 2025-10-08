# OPERA.RESORT_RATE_NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note ID based n sequence RESORT_RATE_NOTES_SEQNO.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code to which this record applies.
- `NOTE_TEXT` (VARCHAR2) **NOT NULL** – Approval note for this rate code and property.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)