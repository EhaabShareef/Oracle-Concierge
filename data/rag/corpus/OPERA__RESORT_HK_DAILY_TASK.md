# OPERA.RESORT_HK_DAILY_TASK

## Columns
- `TASK_SEQ_NO` (NUMBER) **NOT NULL** – Sequence Number uniquely identifying a task.
- `TASK_DATE` (DATE) **NOT NULL** – The date on which this task is created.
- `TASK_CODE` (VARCHAR2) – The task code such as room cleaning,Inspection etc.[This is hardcoded for simple tasks]
- `TASK_SHEET_NO` (NUMBER) **NOT NULL** – Indicates the daily task sheet number . Used to distinguish the daily tasks for a task code.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `TASK_COMPLETED_DATE` (DATE) – Date on which task is completed.
- `TASK_CREDITS` (NUMBER) – Credits assigned for a particular task.
- `TASK_INSTRUCTIONS` (VARCHAR2) – Any specific instructions for the task.
- `AUTO_GENERATE_IND` (VARCHAR2) – Indicates if task has been automatically generated.
- `AUTO_GENERATE_FILTERS` (VARCHAR2) – Auto generated filters.
- `SIMPLE_TASK_YN` (VARCHAR2) – This indicates whether the task is simple or not
- `TASK_SHEET_TYPE` (VARCHAR2) – Indicates the task sheet type, possible values: [A]utomatic, [F]loating Sheet, [N]o Services required, [M]anually created
- `HK_BREAKOUT_JOB_ID` (NUMBER) – Breakout Job ID.
- `LOCKED_DATE` (DATE) – Date and Time that this task sheet was locked.
- `LOCKED_BY_USER` (NUMBER) – User ID who locked this tasksheet.
- `TARGET_CREDITS` (NUMBER) – Target Credits.
- `TRAVELING_CREDITS` (NUMBER) – Total traveling credits for this task sheet based on change of floors

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_DAILY_TASK.HK_BREAKOUT_JOB_ID **constraint** OPERA.RESORT_HK_BREAKOUT.HK_BREAKOUT_JOB_ID (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM.TASK_SEQ_NO **constraint** OPERA.RESORT_HK_DAILY_TASK.TASK_SEQ_NO (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK_EMP.TASK_SEQ_NO **constraint** OPERA.RESORT_HK_DAILY_TASK.TASK_SEQ_NO (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK.TASK_CODE **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)