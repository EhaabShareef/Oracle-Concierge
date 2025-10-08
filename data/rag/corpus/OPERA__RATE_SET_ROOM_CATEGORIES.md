# OPERA.RATE_SET_ROOM_CATEGORIES

## Columns
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category for the rate set.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_SET_ID` (NUMBER) **NOT NULL** – Internal rate set id

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_SET_ROOM_CATEGORIES.RATE_SET_ID **constraint** OPERA.RATE_SET.RATE_SET_ID (confidence 0.9)