# OPERA.NOTE_TYPE_DEPT

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NOTE_TYPE` (VARCHAR2) **NOT NULL** – Classify the notes in different groups such as Account, Booking, Activity etc.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Note Codes under each type. Eg General Notes, Reservation Notes, Marketing Notes etc.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department code.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default

## Synonyms
- opera (weight 4.789999999999991)