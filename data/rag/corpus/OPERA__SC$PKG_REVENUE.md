# OPERA.SC$PKG_REVENUE

## Columns
- `REVENUE_GROUP` (VARCHAR2) – Revenue Group
- `ORDER_BY` (NUMBER) – Sorting Order
- `FORECAST_REVENUE` (NUMBER) – Forecasted Revenue
- `EXPECTED_COST` (NUMBER) – Expected Cost
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PKG_EV_LINK` (NUMBER) **NOT NULL** – Package Event ID
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `PKG_PRICE_LINK` (NUMBER) **NOT NULL** – Package Price ID
- `EXPECTED_REVENUE` (NUMBER) – Expected Revenue

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_REVENUE.PKG_PRICE_LINK **constraint** OPERA.SC$PKG_PRICE.PKG_PRICE_ID (confidence 0.9)