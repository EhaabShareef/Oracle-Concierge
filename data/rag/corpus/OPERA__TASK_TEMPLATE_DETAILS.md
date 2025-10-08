# OPERA.TASK_TEMPLATE_DETAILS

## Columns
- `TEMPLATE_ID` (NUMBER) **NOT NULL** – Template Seq. No.
- `TASK_CODE` (NUMBER) **NOT NULL** – Task Code
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASK_TEMPLATE_DETAILS.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.TASK_TEMPLATE_DETAILS.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)