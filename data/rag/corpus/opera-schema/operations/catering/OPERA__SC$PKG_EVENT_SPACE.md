# OPERA.SC$PKG_EVENT_SPACE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `PKG_LINK` (NUMBER) **NOT NULL** – PKG ID from SC$PKG_EVENT
- `ROOM_RATE` (VARCHAR2) **NOT NULL** – Function Space Rate Code.
- `ORDER_BY` (NUMBER) **NOT NULL** – Pickup Sequence during the booking process.
- `ROOM` (VARCHAR2) **NOT NULL** – Function Space Code.
- `ROOM_SETUP` (VARCHAR2) **NOT NULL** – Function Space Setup Code.
- `PKG_EV_ID` (NUMBER) **NOT NULL** – PKG_EV_ID from SC$PKG_EVENT
- `SHAREABLE_YN` (VARCHAR2) – If �Y� then Function Space will be booked as shared and if �N� space will be booked as exclusive.

## Synonyms
- opera (weight 4.789999999999991)