# OPERA.RATE_DISCOUNT_LEVELS

## Columns
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `DISCOUNT_LEVEL` (NUMBER) **NOT NULL** – Discount Level ID.
- `DESCRIPTION` (VARCHAR2) – Discount Level Description.
- `DISCOUNT` (NUMBER) – Discount Percentage.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `REVENUE_PRODUCTION` (NUMBER) – Chain-wide or property specific the total revenue spent to reach this discount level.
- `ROOM_PRODUCTION` (NUMBER) – Chain-wide or property specific room night production needed to reach this discount level.

## Synonyms
- opera (weight 4.789999999999991)