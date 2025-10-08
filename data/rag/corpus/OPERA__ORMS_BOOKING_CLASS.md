# OPERA.ORMS_BOOKING_CLASS

## Columns
- `BOOKING_CLASS_ID` (NUMBER) **NOT NULL** – Unique booking class ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `CLASS_CODE` (VARCHAR2) **NOT NULL** – Class Code such as actual code based on class type.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RESVCNCL_DIST.BOOKING_CLASS_ID **constraint** OPERA.ORMS_BOOKING_CLASS.BOOKING_CLASS_ID (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)