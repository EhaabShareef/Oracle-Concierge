# OPERA.MARKET_CODES_TEMPLATE

## Columns
- `PARENT_MARKET_CODE` (VARCHAR2) – Market group attached to the market code
- `DESCRIPTION` (VARCHAR2) – Description of the market code
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `DISPLAY_COLOR` (VARCHAR2) – Color to display for market code
- `SC_ORDERBY` (NUMBER) – Display sequence for S&C
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `PRINT_GROUP` (VARCHAR2) – Print Group for Nationality Report
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `MARKET_CODE` (VARCHAR2) **NOT NULL** – Market code

## Synonyms
- opera (weight 4.789999999999991)