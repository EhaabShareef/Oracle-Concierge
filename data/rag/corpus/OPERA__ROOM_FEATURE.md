# OPERA.ROOM_FEATURE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – The room this feature helps to describe.
- `FEATURE` (VARCHAR2) **NOT NULL** – The feature that helps to describe this room.
- `BUILDING` (VARCHAR2) – Not used
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)