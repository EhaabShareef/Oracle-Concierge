# OPERA.RESV_REFRESH_FILTERS

## Columns
- `RESV_REFRESH_ID` (NUMBER) **NOT NULL** – Unique ID for Refresh.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_REFRESH_FILTERS.RESV_REFRESH_ID **constraint** OPERA.RESV_REFRESH_HEADER.RESV_REFRESH_ID (confidence 0.9)