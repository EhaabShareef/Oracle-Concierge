# OPERA.SC_DEMAND_DAY_TYPE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code this record belongs to.
- `DT_CODE` (VARCHAR2) **NOT NULL** – Demand Day Type Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Demand Day Description.
- `DISPLAY_COLOR` (VARCHAR2) – Display color.
- `ORDER_BY` (NUMBER) – Display Order.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC_DEMAND_DATES.RESORT **constraint** OPERA.SC_DEMAND_DAY_TYPE.RESORT (confidence 0.9)
- OPERA.SC_DEMAND_DATES.DT_CODE **constraint** OPERA.SC_DEMAND_DAY_TYPE.DT_CODE (confidence 0.9)