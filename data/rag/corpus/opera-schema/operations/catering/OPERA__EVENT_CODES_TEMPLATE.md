# OPERA.EVENT_CODES_TEMPLATE

## Columns
- `EVENT_CODE` (VARCHAR2) **NOT NULL** – Event code
- `EVENT_DESC` (VARCHAR2) – Description of the event
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `BLACKOUT_YN` (VARCHAR2) **NOT NULL** – Indicates whether an event is a blackout event or not.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SHOW_IN_OPERA_YN` (VARCHAR2) – Indicates if the event should be displayed in Opera.

## Synonyms
- opera (weight 4.789999999999991)