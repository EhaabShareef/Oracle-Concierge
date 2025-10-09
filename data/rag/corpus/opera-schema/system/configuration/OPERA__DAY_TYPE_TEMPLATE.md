# OPERA.DAY_TYPE_TEMPLATE

## Columns
- `DT_CODE` (VARCHAR2) **NOT NULL** – Day Type code
- `DT_DESC` (VARCHAR2) **NOT NULL** – Day Type description
- `DT_REMARKS` (VARCHAR2) – Remarks for the day type
- `DT_MULTIPLIER` (NUMBER) – Amount to be multiplied before showing in rate query
- `SELL_SEQUENCE` (NUMBER) – Order the day type is shown
- `DT_ADDER` (NUMBER) – Amount to be added  before showing in rate query
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `DT_COLOR` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)