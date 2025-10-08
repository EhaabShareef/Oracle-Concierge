# OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category / Room Pool Code (S&C Room Type)
- `RATE_PROGRAM` (VARCHAR2) **NOT NULL** – Rate Program Code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date.
- `END_DATE` (DATE) **NOT NULL** – End Date.
- `LINKED_ROOM_TYPES` (VARCHAR2) – List of selected Room Types linked to the Room Pool.
- `RATE1` (NUMBER) – Rate 1.
- `RATE2` (NUMBER) – Rate 2.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.RESORT **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.ROOM_CATEGORY **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.ROOM_CATEGORY (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.RATE_PROGRAM **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.RATE_PROGRAM (confidence 0.9)