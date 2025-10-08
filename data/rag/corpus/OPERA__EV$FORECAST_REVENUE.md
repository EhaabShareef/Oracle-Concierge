# OPERA.EV$FORECAST_REVENUE

## Columns
- `EV_FORECASTID` (NUMBER) **NOT NULL** – Foreign Key into EV$FORECAST
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type Code
- `REV_AMOUNT` (NUMBER) – Revenue Amount
- `FLAT_YN` (VARCHAR2) – Flat Amount if Y, otherwise per Person
- `BUDGET_SPLIT` (NUMBER) – Budget Split Percentage
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EV$FORECAST_REVENUE.EV_FORECASTID **constraint** OPERA.EV$FORECAST.EV_FORECASTID (confidence 0.9)