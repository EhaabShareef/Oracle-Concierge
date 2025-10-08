# OPERA.ORMS_RESVCNCL_DIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `RESV_CNCL_FLAG` (VARCHAR2) **NOT NULL** – (R)eservation or (C)ancellation flag.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `BOOKING_CLASS_ID` (NUMBER) **NOT NULL** – Booking class ID.
- `LEAD_DAY` (NUMBER) **NOT NULL** – Lead day before arrival date.
- `ACTUAL` (NUMBER) – Actual reservation/cancellations.
- `ADJUSTED_ACTUAL` (NUMBER) – Unconstraint system calculated actual reservation/cancellations.
- `HISTORY` (NUMBER) – System calculated historical value for this record.
- `FORECAST` (NUMBER) – System calculated best forecast out of all models.
- `OVERRIDE_FORECAST` (NUMBER) – Not used.
- `FORECAST_MODEL1` (NUMBER) – System calculated additive model forecast.
- `FORECAST_MODEL2` (NUMBER) – System calculated multiplicative model forecast.
- `FORECAST_MODEL3` (NUMBER) – System calculated TLPE defined formula forecast.
- `FORECAST_MODEL4` (NUMBER) – System calculated ORMS defined formula forecast.
- `MIN_FORECAST` (NUMBER) – Lower bound for forecast.
- `MAX_FORECAST` (NUMBER) – Upper bound for forecast.
- `EVENT_IMPACT` (NUMBER) – Considered event impact yes/no?
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `DOWSEASON` (VARCHAR2) **NOT NULL** – Day of Week and Season concatenation for indexing purpose.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RESVCNCL_DIST.RESORT **constraint** OPERA.ORMS_RESV_DATA.RESORT (confidence 0.9)
- OPERA.ORMS_RESVCNCL_DIST.TRUNC_ARRIVAL_DATE **constraint** OPERA.ORMS_RESV_DATA.TRUNC_ARRIVAL_DATE (confidence 0.9)
- OPERA.ORMS_RESVCNCL_DIST.BOOKING_CLASS_ID **constraint** OPERA.ORMS_BOOKING_CLASS.BOOKING_CLASS_ID (confidence 0.9)