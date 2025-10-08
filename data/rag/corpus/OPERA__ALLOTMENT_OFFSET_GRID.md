# OPERA.ALLOTMENT_OFFSET_GRID

## Columns
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID link for Allotment Header.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Date from ALLOTMENT$DETAIL.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category reserved.
- `ROOM_CLASS` (VARCHAR2) – Room Class reserved.
- `SC_ROOM_CATEGORY` (VARCHAR2) – S&C Room Category mapped to ROOM_CATEGORY.
- `QUANTITY` (NUMBER) – Number of Rooms reserved.
- `OCC1` (NUMBER) – Number of rooms by Occupancy 1.
- `OCC2` (NUMBER) – Number of rooms by Occupancy 2.
- `OCC3` (NUMBER) – Number of rooms by Occupancy 3.
- `OCC4` (NUMBER) – Number of rooms by Occupancy 4.
- `PICKUP_QUANTITY` (NUMBER) – Number of pickup rooms.
- `PICKUP_OCC1` (NUMBER) – Number of pickup rooms by Occupancy 1.
- `PICKUP_OCC2` (NUMBER) – Number of pickup rooms by Occupancy 2.
- `PICKUP_OCC3` (NUMBER) – Number of pickup rooms by Occupancy 3.
- `PICKUP_OCC4` (NUMBER) – Number of pickup rooms by Occupancy 4.
- `RATE1` (NUMBER) – 1 person rate.
- `RATE2` (NUMBER) – 2 person rate.
- `RATE3` (NUMBER) – 3 person rate.
- `RATE4` (NUMBER) – 4 person rate.
- `RATEAP` (NUMBER) – Additional person rate.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `OFFSET_TYPE` (VARCHAR2) **NOT NULL** – Identifies the detail record for Offset Type internal values.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_OFFSET_GRID.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT_OFFSET_GRID.RESORT **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_OFFSET_GRID.OFFSET_TYPE **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.OFFSET_TYPE (confidence 0.9)