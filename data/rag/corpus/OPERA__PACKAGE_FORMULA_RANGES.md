# OPERA.PACKAGE_FORMULA_RANGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `AMOUNT_FROM` (NUMBER) **NOT NULL** – Defines the starting value for the amount range.
- `AMOUNT_TO` (NUMBER) – Defines the ending value for the amount range.
- `TAX_AMOUNT` (NUMBER) – Defines the qualified tax amount that falls into the configured amount ranges.
- `INTERVAL_AMOUNT` (NUMBER) – Defines the incremental value for the amounts that qualify for additional tax amounts.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `TAX_PERCENTAGE` (NUMBER) – The Luxury Tax Percentage for the country for which this record belongs to.
- `RECORD_TYPE` (VARCHAR2) – Identifies the record type: [L]uxury Tax, [G]ST Tax, [C]ity Tax.
- `PKG_FORMULA_RANGE_ID` (NUMBER) **NOT NULL** – Oracle sequence to maintain uniqueness.
- `TAX_RANGE_TYPE` (VARCHAR2) – Stores the Japanese Tax Range Type.

## Synonyms
- opera (weight 4.789999999999991)