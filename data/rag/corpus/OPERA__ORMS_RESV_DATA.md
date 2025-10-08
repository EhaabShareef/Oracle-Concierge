# OPERA.ORMS_RESV_DATA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `REOPTIMIZE_YN` (VARCHAR2) – Do we need to reoptimize the arrival date?
- `MAX_VARIANCE` (NUMBER) – Forecast max variance. If occupancy falls above this value reforecast is needed.
- `DOWSEASON` (VARCHAR2) **NOT NULL** – Day of week and Season flag.
- `UNCONST_DEMAND_PCT` (NUMBER) – Unconstraint Demand Percentage.
- `MIN_VARIANCE` (NUMBER) – Forecast min variance. If occupancy falls below this value reforecast is needed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RATE_DIST.RESORT **constraint** OPERA.ORMS_RESV_DATA.RESORT (confidence 0.9)
- OPERA.ORMS_RATE_DIST.TRUNC_ARRIVAL_DATE **constraint** OPERA.ORMS_RESV_DATA.TRUNC_ARRIVAL_DATE (confidence 0.9)
- OPERA.ORMS_RESVCNCL_DIST.RESORT **constraint** OPERA.ORMS_RESV_DATA.RESORT (confidence 0.9)
- OPERA.ORMS_RESVCNCL_DIST.TRUNC_ARRIVAL_DATE **constraint** OPERA.ORMS_RESV_DATA.TRUNC_ARRIVAL_DATE (confidence 0.9)