# OPERA.RESORT_TURNDOWN_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BASED_ON_VALUE` (VARCHAR2) **NOT NULL** – Reservation with this attribute code will receive turndown services.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `BASED_ON_TYPE` (VARCHAR2) **NOT NULL** – Reservation Attribute that turndown is based on. Valid values: RATE_CODE, ROOM_TYPE, MARKET_CODE, SPECIAL_CODE, MEMBERSHIP_LEVEL
- `UPDATE_USER` (NUMBER) – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)