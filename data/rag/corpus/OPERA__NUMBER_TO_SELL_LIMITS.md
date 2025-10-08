# OPERA.NUMBER_TO_SELL_LIMITS

## Columns
- `LIMIT_ID` (NUMBER) **NOT NULL** – Internal id
- `LIMIT_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use in the system. User enterable.
- `NUMBER_TO_SELL` (NUMBER) **NOT NULL** – The number of this combination to sell.
- `ROOM_CLASS` (VARCHAR2) – The room class for which to define an allocation.
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which to define an allocation.
- `OPUS_CREATED_YN` (VARCHAR2) – Opus created the sell limit Y/N
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)