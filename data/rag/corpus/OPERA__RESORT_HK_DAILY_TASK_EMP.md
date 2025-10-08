# OPERA.RESORT_HK_DAILY_TASK_EMP

## Columns
- `TASK_SEQ_NO` (NUMBER) **NOT NULL** – Internal sequence number
- `EMP_ID` (VARCHAR2) **NOT NULL** – Employee Id
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `EMP_INSTRUCTIONS` (VARCHAR2) – Specific instructions for the employee.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_DAILY_TASK_EMP.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK_EMP.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK_EMP.TASK_SEQ_NO **constraint** OPERA.RESORT_HK_DAILY_TASK.TASK_SEQ_NO (confidence 0.9)