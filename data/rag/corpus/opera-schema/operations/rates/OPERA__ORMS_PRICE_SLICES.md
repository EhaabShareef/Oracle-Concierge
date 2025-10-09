# OPERA.ORMS_PRICE_SLICES

## Columns
- `PRICESLICE_ID` (NUMBER) **NOT NULL** – Unique ID for the priceslice.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield category.
- `SLICE_FROM` (NUMBER) **NOT NULL** – Starting amount for the price slice.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_PRICE_SLICES.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_SLICES.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_PRICE_DETAILS.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_SLICES.PRICESLICE_ID (confidence 0.9)
- OPERA.ORMS_RATE_DIST.PRICESLICE_ID **constraint** OPERA.ORMS_PRICE_SLICES.PRICESLICE_ID (confidence 0.9)