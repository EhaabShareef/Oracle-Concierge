# OPERA.RESORT_DAY_TYPE_DATES

## Columns
- `DT_DATE` (DATE) **NOT NULL** – Day type date
- `DT_CODE` (VARCHAR2) – Day type code
- `RANK_VALUE` (NUMBER) – Stores the Rank Value, any integer value between 1 and 10.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_DAY_TYPE_DATES.RESORT **constraint** OPERA.RESORT_DAY_TYPE.RESORT (confidence 0.9)
- OPERA.RESORT_DAY_TYPE_DATES.DT_CODE **constraint** OPERA.RESORT_DAY_TYPE.DT_CODE (confidence 0.9)