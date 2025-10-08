# OPERA.EV$FORECAST

## Columns
- `EV_FORECASTID` (NUMBER) **NOT NULL** – EV_FORECAST_SEQNO
- `EV_TYPE` (VARCHAR2) **NOT NULL** – Event Type
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FC_BEGIN` (DATE) – Forecast Start Date
- `FC_END` (DATE) – Forecast Enddate
- `BOOKING_TYPE` (VARCHAR2) – Allotment Type attached to this event forecast record.
- `MARKET_CODE` (VARCHAR2) – Market Code attached to this event forecast record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EV$FORECAST_REVENUE.EV_FORECASTID **constraint** OPERA.EV$FORECAST.EV_FORECASTID (confidence 0.9)
- OPERA.EV$FORECAST.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)