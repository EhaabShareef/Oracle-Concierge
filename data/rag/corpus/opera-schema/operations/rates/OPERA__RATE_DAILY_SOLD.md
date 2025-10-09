# OPERA.RATE_DAILY_SOLD

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category for this bucket.
- `RESERVATION_DATE` (DATE) **NOT NULL** – The date for this bucket.
- `COMPONENT_ROOM_YN` (VARCHAR2) **NOT NULL** – Is the room a suite or not
- `NUMBER_SOLD` (NUMBER) **NOT NULL** – The number sold so far.
- `ROOM_CLASS` (VARCHAR2) – Room Class
- `OUT_OF_ORDER_YN` (VARCHAR2)
- `OWNER_NUMBER_SOLD` (NUMBER) – The number of Owner Rooms (not in rental program) sold so far.

## Synonyms
- opera (weight 4.789999999999991)