# OPERA.ADVANCED_DISCOUNT_CODES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `DISCOUNT_CODE` (VARCHAR2) **NOT NULL** – Discount Code.
- `MIN_OCCUPANCY` (NUMBER) **NOT NULL** – Minimum property occupancy percentage.
- `MAX_OCCUPANCY` (NUMBER) **NOT NULL** – Maximum property occupancy percentage.
- `DISCOUNT_PERCENT` (NUMBER) **NOT NULL** – Discount Percentage.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `CALCULATION_TYPE` (VARCHAR2) **NOT NULL** – Calculation Type: [A] - % of Average Daily Rate.

## Synonyms
- opera (weight 4.789999999999991)