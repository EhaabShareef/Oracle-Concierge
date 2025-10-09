# OPERA.SC_DEMAND_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DT_CODE` (VARCHAR2) **NOT NULL** – Demand Day Code.
- `DT_DATE` (DATE) **NOT NULL** – Demand Date.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC_DEMAND_DATES.RESORT **constraint** OPERA.SC_DEMAND_DAY_TYPE.RESORT (confidence 0.9)
- OPERA.SC_DEMAND_DATES.DT_CODE **constraint** OPERA.SC_DEMAND_DAY_TYPE.DT_CODE (confidence 0.9)