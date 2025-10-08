# OPERA.GDS_CONV_CURRENCIES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency code used by organization
- `GDS_CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Equivalent currency code that GDS host uses
- `BEGIN_DATE` (DATE) **NOT NULL** – Date when currency code is available for the booking process
- `END_DATE` (DATE) – Date when Currency code will be deactivated
- `LANYON_DECIMAL_POSITION` (NUMBER) – Number of decimal positions used by currency for rate update process
- `GDS_DECIMAL_POSITION` (NUMBER) **NOT NULL** – Number of decimal positions for currency per GDS host
- `UPDATE_DATE` (DATE) **NOT NULL** – stores last time record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)