# OPERA.DAILY$FORECAST_REVTYPES

## Columns
- `FORECAST_ID` (NUMBER) **NOT NULL** – Unique Forecast ID
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type code
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `AMOUNT` (NUMBER) – Revenue Amount
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DAILY$FORECAST_REVTYPES.FORECAST_ID **constraint** OPERA.DAILY$FORECAST.FORECAST_ID (confidence 0.9)