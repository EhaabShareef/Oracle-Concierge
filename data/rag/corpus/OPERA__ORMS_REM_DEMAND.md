# OPERA.ORMS_REM_DEMAND

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield category.
- `HURDLE_DATE` (DATE) **NOT NULL** – Date when Hurdle is applicable.
- `LOS` (NUMBER) **NOT NULL** – Length of Stay for which hurdle is applicable. 0 means more than maximum length of stay.
- `HURDLE_STEP_PRICESLICE_ID` (NUMBER) **NOT NULL** – Priceslice ID os the hurdle step amount.
- `HURDLE_STEP_AMOUNT` (NUMBER) – Hurdle Step Amount.
- `REM_FORECAST` (NUMBER) – Remaining Forecast.
- `OPTIMAL_DEMAND` (NUMBER) – Optimal Demand.
- `HURDLE_CEILING` (NUMBER) – Maximum calculated hurdle value for the given combination.
- `PRICE` (NUMBER) – Price.
- `PRICESLICE_ID` (NUMBER) – Priceslice ID.
- `INSERT_USER` (NUMBER) – User who inserted the record.
- `INSERT_DATE` (DATE) – Date when record was inserted.
- `UPDATE_USER` (NUMBER) – User who updated the record.
- `UPDATE_DATE` (DATE) – Date when record was updated.

## Synonyms
- opera (weight 4.789999999999991)