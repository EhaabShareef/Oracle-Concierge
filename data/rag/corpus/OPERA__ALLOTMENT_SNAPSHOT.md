# OPERA.ALLOTMENT_SNAPSHOT

## Columns
- `SNAPSHOT_TYPE` (VARCHAR2) **NOT NULL** – Possible Snapshot types: original, current, pickup
- `ROOM_CLASS` (VARCHAR2) – Room Class reserved
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Date from ALLOTMENT_DETAIL
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `OCC2` (NUMBER) – Number of rooms by Occupancy 2
- `OCC3` (NUMBER) – Number of rooms by Occupancy 3
- `OCC4` (NUMBER) – Number of rooms by Occupancy 4
- `RATE1` (NUMBER) – Occupancy 1 Rate
- `RATE2` (NUMBER) – Occupancy 2 Rate
- `RATE3` (NUMBER) – Occupancy 3 Rate
- `RATE4` (NUMBER) – Occupancy 4 Rate
- `RATEAP` (NUMBER) – Occupancy Additional Rate
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CHANGE_DATE` (DATE) – Contains the latest Business Date when changes have occured.
- `QUANTITY` (NUMBER) – Number of Rooms reserved
- `OCC1` (NUMBER) – Number of rooms by Occupancy 1
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category reserved
- `SC_ROOM_CATEGORY` (VARCHAR2) – S&C Room Category mapped to ROOM_CATEGORY

## Synonyms
- opera (weight 4.789999999999991)