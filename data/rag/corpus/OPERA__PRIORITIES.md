# OPERA.PRIORITIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRIORITY_CODE` (VARCHAR2) **NOT NULL** – Priority code( constitutes PK along with resort)
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Priority description
- `PRIORITY_SEQ_NUMBER` (NUMBER) **NOT NULL** – A number which indicates the importance of a priority.
- `COLOR_CODE_DESCRIPTION` (VARCHAR2) – Description of the color code
- `COLOR_CODE` (VARCHAR2) – Contains the color code in which the record has to be shown because of the current priority

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.PRIORITIES.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.PRIORITY_CODE **constraint** OPERA.PRIORITIES.PRIORITY_CODE (confidence 0.9)
- OPERA.LOCATIONS.RESORT **constraint** OPERA.PRIORITIES.RESORT (confidence 0.9)
- OPERA.LOCATIONS.PRIORITY_CODE **constraint** OPERA.PRIORITIES.PRIORITY_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.PRIORITIES.RESORT (confidence 0.9)
- OPERA.TASKS.PRIORITY_CODE **constraint** OPERA.PRIORITIES.PRIORITY_CODE (confidence 0.9)