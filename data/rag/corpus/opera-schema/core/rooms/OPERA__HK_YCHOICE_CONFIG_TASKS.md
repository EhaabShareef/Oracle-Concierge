# OPERA.HK_YCHOICE_CONFIG_TASKS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this task belongs to.
- `TASK_CODE` (VARCHAR2) **NOT NULL** – Housekeeping task code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_YCHOICE_CONFIG_TASKS.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.HK_YCHOICE_CONFIG_TASKS.TASK_CODE **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)