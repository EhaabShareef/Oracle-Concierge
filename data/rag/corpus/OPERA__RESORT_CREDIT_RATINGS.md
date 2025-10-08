# OPERA.RESORT_CREDIT_RATINGS

> Profile credit ratings by resorts.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `CREDIT_RATING` (VARCHAR2) **NOT NULL** – Credit rating code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for the credit rating code.
- `ORDER_BY` (NUMBER) – Display sequence.
- `CAN_DELETE_YN` (VARCHAR2) – Identify that SID data or user entered Data.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)