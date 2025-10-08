# OPERA.BUSINESS$PROFILE_BLOCK

## Columns
- `PROFILE_ID` (NUMBER) **NOT NULL** – Link to BUSINESS$PROFILE
- `DAY_ORDER` (NUMBER) **NOT NULL** – Day Order.
- `ROOM_CATEGORY` (NUMBER) **NOT NULL** – This is the Room Type booked for this grid template.
- `FORECASTED_TO_SELL` (NUMBER) – Forecasted rooms for this room category.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_BLOCK.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)