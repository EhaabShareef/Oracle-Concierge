# OPERA.CREDIT_RATINGS_TEMPLATE

> Profile credit ratings template.

## Columns
- `CREDIT_RATING` (VARCHAR2) **NOT NULL** – Credit rating code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `ORDER_BY` (NUMBER) – Display sequence.
- `CAN_DELETE_YN` (VARCHAR2) – Value N indicate SID Data.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)