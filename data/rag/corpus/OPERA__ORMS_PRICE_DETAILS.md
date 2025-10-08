# OPERA.ORMS_PRICE_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `HEADER_ID` (NUMBER) **NOT NULL** – Internal ID.
- `PRICE_FROM` (NUMBER) **NOT NULL** – Price from value for the overridden price slice.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date on which record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date on which record was modified.
- `PRICESLICE_ID` (NUMBER) **NOT NULL** – Price slice ID that this record refers to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_PRICE_ROOM_DELTA.RESORT **constraint** OPERA.ORMS_PRICE_DETAILS.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_ROOM_DELTA.HEADER_ID **constraint** OPERA.ORMS_PRICE_DETAILS.HEADER_ID (confidence 0.9)
- OPERA.ORMS_PRICE_DETAILS.RESORT **constraint** OPERA.ORMS_PRICE_HEADER.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_DETAILS.HEADER_ID **constraint** OPERA.ORMS_PRICE_HEADER.HEADER_ID (confidence 0.9)
- OPERA.ORMS_PRICE_DETAILS.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_SLICES.PRICESLICE_ID (confidence 0.9)
- OPERA.ORMS_PRICE_ROOM_DELTA.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_DETAILS.PRICESLICE_ID (confidence 0.9)