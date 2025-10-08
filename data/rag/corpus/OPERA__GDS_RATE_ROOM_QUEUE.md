# OPERA.GDS_RATE_ROOM_QUEUE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel.
- `GDS_RATE_CODE` (VARCHAR2) **NOT NULL** – Channel Rate Code.
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Channel Room Category.
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE) **NOT NULL**
- `RATE_TIER` (NUMBER) **NOT NULL** – Rate tier.
- `RATE_CREATE_YN` (VARCHAR2) **NOT NULL** – Denote whether it is rate create (Y) or rate update.

## Synonyms
- opera (weight 4.789999999999991)