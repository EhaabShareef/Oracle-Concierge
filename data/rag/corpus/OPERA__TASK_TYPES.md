# OPERA.TASK_TYPES

## Columns
- `TYPE_CODE` (VARCHAR2) **NOT NULL** – Type code (PK along with resort)
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the current type code
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.TASK_TYPES.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.TYPE_CODE **constraint** OPERA.TASK_TYPES.TYPE_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.TASK_TYPES.RESORT (confidence 0.9)
- OPERA.TASKS.TYPE_CODE **constraint** OPERA.TASK_TYPES.TYPE_CODE (confidence 0.9)