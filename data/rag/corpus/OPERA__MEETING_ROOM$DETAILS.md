# OPERA.MEETING_ROOM$DETAILS

## Columns
- `ROOM` (VARCHAR2) **NOT NULL** – Room Code for the Function Space
- `CODE` (VARCHAR2) **NOT NULL** – Meeting Room setup Code
- `CODE_VALUE` (VARCHAR2) – Value entered for the code
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEETING_ROOM$DETAILS.RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)
- OPERA.MEETING_ROOM$DETAILS.ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)