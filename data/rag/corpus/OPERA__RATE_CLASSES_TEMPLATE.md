# OPERA.RATE_CLASSES_TEMPLATE

## Columns
- `RATE_CLASS` (VARCHAR2) **NOT NULL** – The rate class which is valid for this property
- `DESCRIPTION` (VARCHAR2) – Description of the rate class
- `BEGIN_DATE` (DATE) – Start date of the rate class
- `END_DATE` (DATE) – End date of the rate class
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)