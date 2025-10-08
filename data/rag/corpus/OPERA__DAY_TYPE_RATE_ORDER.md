# OPERA.DAY_TYPE_RATE_ORDER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate code
- `DT_CODE` (VARCHAR2) **NOT NULL** – Day Type code
- `DISPLAY_SEQUENCE` (NUMBER) – Sequence of the Rate Code for the Day Type code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DAY_TYPE_RATE_ORDER.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.DAY_TYPE_RATE_ORDER.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)