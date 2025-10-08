# OPERA.TEMP_V5I_OCCUPANCY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `OCCUPANCY_DATE` (DATE) **NOT NULL** – Considered occupancy date.
- `MARKET_CODE` (VARCHAR2) – Market Segment Code.
- `PHYSICAL_ROOMS` (NUMBER) – Physical rooms of the hotel for the date.
- `OO_ROOMS` (NUMBER) – Out of order room count for the date.
- `OS_ROOMS` (NUMBER) – Out of service room count for the date.
- `ROOMS_SOLD` (NUMBER) – Rooms sold for the date.
- `ROOM_REVENUE` (NUMBER) – Room revenue for the date.
- `ROOM_ARRIVALS` (NUMBER) – Arrival rooms count for the date.
- `ROOM_DEPARTURES` (NUMBER) – Departure rooms count for the date.
- `TOTAL_REVENUE` (NUMBER) – Total revenue for the date.
- `FOOD_REVENUE` (NUMBER) – Food revenue for the date.
- `CANCELLED_ROOMS` (NUMBER) – Cancelled rooms count for the date.
- `NO_SHOW_ROOMS` (NUMBER) – No show rooms count for the date.
- `RES_TYPE` (VARCHAR2) – Reservation type for the record
- `ROOM_TYPE` (VARCHAR2) – Stores the room type associated with the combination of market code, reservation type, etc.

## Synonyms
- opera (weight 4.789999999999991)