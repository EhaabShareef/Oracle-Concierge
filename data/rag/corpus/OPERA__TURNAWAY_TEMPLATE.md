# OPERA.TURNAWAY_TEMPLATE

## Columns
- `TURNAWAY_CODE` (VARCHAR2) **NOT NULL** – Turnaway code
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the turnaway code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `TURNAWAY_TYPE` (VARCHAR2) – Type of turnaway
- `CAN_DELETE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)