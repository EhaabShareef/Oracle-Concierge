# OPERA.HURDLE_RATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `HURDLE_DATE` (DATE) **NOT NULL** – Date of the hurdle
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Type hurdle applies
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield cateogry the hurdle applies to
- `LOS` (NUMBER) **NOT NULL** – Length of Stay (opus2)
- `ROOM_CATEGORY_LABEL` (VARCHAR2) – Room Type code hurdle applies to
- `DELTA` (NUMBER) – Delta amount which needs to be applied to each ceiling until maxsolds is reached
- `HURDLE` (NUMBER) – Hurdle amount
- `OVERRIDE` (VARCHAR2) – Overridden by user Y/N
- `UPSOLDS` (NUMBER) – Number of room types sold
- `CEILING` (NUMBER) – Number to reach before delta is applicable
- `MAXSOLDS` (NUMBER) – Maximum room types to sell
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `YM_CODE` (VARCHAR2) – Yield Market Code.
- `ORMS_PRICE_ROOM_DELTA` (NUMBER) – Stores the delta value from ORMS_PRICE_ROOM_DELTA table from last process run for comparison.

## Synonyms
- opera (weight 4.789999999999991)