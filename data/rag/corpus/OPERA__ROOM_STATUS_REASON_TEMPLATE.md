# OPERA.ROOM_STATUS_REASON_TEMPLATE

## Columns
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of reason code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `ORDER_BY` (NUMBER) – Display Sequence
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `REASON_CODE` (VARCHAR2) **NOT NULL** – Reason code for OOO/OOS

## Synonyms
- opera (weight 4.789999999999991)