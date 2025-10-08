# OPERA.RESORT_TURNAWAY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TURNAWAY_CODE` (VARCHAR2) **NOT NULL** – Turnaway code
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for the turnaway code
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `TURNAWAY_TYPE` (VARCHAR2) – Type of turnaway code
- `CAN_DELETE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)