# OPERA.SURCHARGE_RANGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `SURCHARGE_TYPE` (VARCHAR2) **NOT NULL** – Surcharge Type. Possible values: CASH
- `MIN_AMOUNT` (NUMBER) **NOT NULL** – Minimum amount of the range.
- `MAX_AMOUNT` (NUMBER) – Maximum amount of the range.
- `SURCHARGE_PERCENT` (NUMBER) – Surcharge Percentage.
- `SURCHARGE_FLAT_AMT` (NUMBER) – Surcharge Flat amount.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.

## Synonyms
- opera (weight 4.789999999999991)