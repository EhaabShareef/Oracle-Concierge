# OPERA.NAME_DISCOUNT_DETAILS

## Columns
- `DISCOUNT_ID` (NUMBER) **NOT NULL** – Part of unique identifier.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – The transaction code for the discount. Part of unique identifier.
- `DISCOUNT_AMT` (NUMBER) – The discount amount. Only one of discount amount and discount percentage can be set for discount.
- `DISCOUNT_PCT` (NUMBER) – The discount percentage. Only one of discount amount and discount percentage can be set for discount.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)