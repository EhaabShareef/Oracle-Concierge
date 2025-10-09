# OPERA.DAILY$FORECAST

## Columns
- `FORECAST_ID` (NUMBER) **NOT NULL** – Unique Forecast ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FORECAST_DATE` (DATE) **NOT NULL** – Forecasted Date
- `ROOM_NIGHTS` (NUMBER) – Forecasted Room Nights
- `ROOM_REVENUE` (NUMBER) – Forecasted Room Revenue
- `ROOM_AVG_RATE` (NUMBER) – Forecasted Average Daily Roon Rate
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DAILY$FORECAST.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.DAILY$FORECAST_REVTYPES.FORECAST_ID **constraint** OPERA.DAILY$FORECAST.FORECAST_ID (confidence 0.9)