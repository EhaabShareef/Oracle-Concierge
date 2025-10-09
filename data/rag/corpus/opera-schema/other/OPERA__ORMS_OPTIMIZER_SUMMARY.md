# OPERA.ORMS_OPTIMIZER_SUMMARY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `LOS` (NUMBER) **NOT NULL** – Length of stay.
- `OPTIMAL` (NUMBER) – Optimizer suggested Acceptable demand.
- `DEMAND` (NUMBER) – Total unconstraint demand.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CAPACITY_TRANSFER` (NUMBER) – No of rooms in access capacity transfered to lower yield category.

## Synonyms
- opera (weight 4.789999999999991)