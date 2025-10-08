# OPERA.FISCAL_BILL_NO_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property for which this record belongs to
- `PERIOD` (VARCHAR2) **NOT NULL** – Period Description contains 2 month names JAN/FEB,MAR/APR hardcoded
- `PREFIX` (VARCHAR2) – Bill No Prefix for each period
- `BEGIN_NO` (NUMBER) – Starting Number
- `END_NO` (NUMBER) – Ending Number
- `ORDER_BY` (NUMBER) – Display order
- `CURRENT_FISCAL_BILL_NO` (NUMBER) – Current Fiscal bill no generated

## Synonyms
- opera (weight 4.789999999999991)