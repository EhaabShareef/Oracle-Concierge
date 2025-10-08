# OPERA.ORMS_PRICE_ROOM_DELTA

> Defines the room level hurdle adjustments.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `HEADER_ID` (NUMBER) **NOT NULL** – Internal ID.
- `PRICESLICE_ID` (NUMBER) **NOT NULL** – Price slice ID that this record refers to.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Internal Room Category.
- `DELTA` (NUMBER) **NOT NULL** – Delta amount that will be used to adjust the hurdle.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date on which record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date on which record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_PRICE_ROOM_DELTA.RESORT **constraint** OPERA.ORMS_PRICE_DETAILS.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_ROOM_DELTA.HEADER_ID **constraint** OPERA.ORMS_PRICE_DETAILS.HEADER_ID (confidence 0.9)
- OPERA.ORMS_PRICE_ROOM_DELTA.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_DETAILS.PRICESLICE_ID (confidence 0.9)