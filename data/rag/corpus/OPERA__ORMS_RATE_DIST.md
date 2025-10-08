# OPERA.ORMS_RATE_DIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `LOS` (NUMBER) **NOT NULL** – Distribution Length of Stay.
- `PRICESLICE_ID` (NUMBER) **NOT NULL** – Distribution price slice.
- `BOOKING_CLASS_ID` (NUMBER) **NOT NULL** – Distribution booking class.
- `MILESTONE_ID` (NUMBER) **NOT NULL** – Distribution milestone ID.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `Y_RESV_ACTUAL` (NUMBER) – Yieldable Actual Reservation.
- `Y_RESV_HISTORY` (NUMBER) – Yieldable calculated historical reservation.
- `Y_RESV_FORECAST` (NUMBER) – Yieldable system forecasted reservation.
- `Y_RESV_COUNTER` (NUMBER) – Yieldable reservation count since last forecast.
- `NY_RESV_ACTUAL` (NUMBER) – Non-Yieldable Actual Reservation.
- `NY_RESV_HISTORY` (NUMBER) – Non-Yieldable calculated historical reservation.
- `NY_RESV_FORECAST` (NUMBER) – Non-Yieldable system forecasted reservation.
- `NY_RESV_COUNTER` (NUMBER) – Non-Yieldable reservation count since last forecast.
- `Y_CNCL_ACTUAL` (NUMBER) – Yieldable Actual cancellation.
- `Y_CNCL_ADJUSTED_ACTUAL` (NUMBER) – Yieldable unconstraint (system calculated) actual cancellation.
- `Y_CNCL_HISTORY` (NUMBER) – Yieldable calculated historical cancellation.
- `Y_CNCL_FORECAST` (NUMBER) – Yieldable system forecasted cancellation.
- `Y_CNCL_COUNTER` (NUMBER) – Yieldable cancellation count since last forecast.
- `NY_CNCL_ACTUAL` (NUMBER) – Non-Yieldable Actual cancellation.
- `NY_CNCL_ADJUSTED_ACTUAL` (NUMBER) – Non-Yieldable unconstraint (system calculated) actual cancellation.
- `NY_CNCL_HISTORY` (NUMBER) – Non-Yieldable calculated historical cancellation.
- `NY_CNCL_FORECAST` (NUMBER) – Non-Yieldable forecasted historical cancellation.
- `NY_CNCL_COUNTER` (NUMBER) – Non-Yieldable cancellation count since last forecast.
- `DEMAND_TRANSFERED` (NUMBER) – No. of rooms transfered from higher yield category (lower ranked) due to access demand.
- `Y_RESV_ADJUSTED_ACTUAL` (NUMBER) – Yieldable unconstraint (system calculated) actual reservation.
- `NY_RESV_ADJUSTED_ACTUAL` (NUMBER) – Non-Yieldable unconstraint (system calculated) actual reservation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RATE_DIST.RESORT **constraint** OPERA.ORMS_RESV_DATA.RESORT (confidence 0.9)
- OPERA.ORMS_RATE_DIST.TRUNC_ARRIVAL_DATE **constraint** OPERA.ORMS_RESV_DATA.TRUNC_ARRIVAL_DATE (confidence 0.9)
- OPERA.ORMS_RATE_DIST.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_SLICES.PRICESLICE_ID (confidence 0.9)