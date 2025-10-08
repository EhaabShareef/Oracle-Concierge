# OPERA.ORMS_YIELD_CAT_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `RECORD_DATE` (DATE) **NOT NULL** – Record Date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `GROUP_TOBE` (NUMBER) – Total expected new group rooms.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_YIELD_CAT_DAILY.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_YIELD_CAT_DAILY.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)