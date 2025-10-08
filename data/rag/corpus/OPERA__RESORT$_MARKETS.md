# OPERA.RESORT$_MARKETS

## Columns
- `MARKET_CODE` (VARCHAR2) **NOT NULL** – Market code
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PARENT_MARKET_CODE` (VARCHAR2) – Market group associated with
- `DESCRIPTION` (VARCHAR2) – Description of the market code
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `DISPLAY_COLOR` (VARCHAR2) – Color to display for market code
- `SC_ORDERBY` (NUMBER) – S&C Display Order
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `PRINT_GROUP` (VARCHAR2) – Print Group for Nationality Report
- `TRX_CODE` (VARCHAR2) – Transaction code associated with the market code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_SET.RESORT **constraint** OPERA.RESORT$_MARKETS.RESORT (confidence 0.9)
- OPERA.RATE_SET.MARKET_CODE **constraint** OPERA.RESORT$_MARKETS.MARKET_CODE (confidence 0.9)
- OPERA.RATE_HEADER.RESORT **constraint** OPERA.RESORT$_MARKETS.RESORT (confidence 0.9)
- OPERA.RATE_HEADER.MARKET_CODE **constraint** OPERA.RESORT$_MARKETS.MARKET_CODE (confidence 0.9)
- OPERA.RESORT$_MARKETS.RESORT **constraint** OPERA.MARKET_GROUPS.RESORT (confidence 0.9)
- OPERA.RESORT$_MARKETS.PARENT_MARKET_CODE **constraint** OPERA.MARKET_GROUPS.MARKET_GROUP (confidence 0.9)