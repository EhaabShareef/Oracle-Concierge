# OPERA.RESORT_HK_TASKS

## Columns
- `TASK_CODE` (VARCHAR2) **NOT NULL** – Uniquely Indicates the house keeping task. Eg Room Cleaning,Inspectrion etc.
- `FREQUENCY` (NUMBER) – The frequency of the task.
- `TASK_ASSIGN_DATE` (DATE) – When this task was last assigned.
- `CREDITS` (NUMBER) – The default credits associated with the task.
- `CREDITS_DEPARTURE` (NUMBER) – Credits associated with the task after departure.
- `ORDER_SEQ` (NUMBER) – Display sequence.
- `DEPARTURE_ROOM_DEFAULT_YN` (VARCHAR2) – Indicates if the task is set as departure room default task.
- `COLOR` (VARCHAR2) – Color in which the task will be displayed in the schedule.
- `CUSTOMIZABLE_YN` (VARCHAR2) – Is Task customizable ?
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `LINEN_CHANGE_YN` (VARCHAR2) – Indicates if this facility task requires a Linen Change.
- `GUEST_REQUESTED_YN` (VARCHAR2) – Flag indicates if the guest has to explicitly request this task.
- `CREDIT_WEIGHTING` (NUMBER) – Credit Weighting. NULL will be treated as 100.
- `CAN_DELETE_YN` (VARCHAR2) – Indicates if this record can be deleted by OPERA users.
- `INACTIVE_DATE` (DATE) – Date this record was made inactive.
- `LONG_DESCRIPTION` (VARCHAR2) – Describes specific instructions related to the task.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `UNIT_OF_FREQUENCY` (VARCHAR2) – Indicates the unit of frequency for the task to be executed.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Short description of the task.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CUSTOM_FACILITY_TASK_HEADER.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_TASK_HEADER.FACILITY_TASK **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)
- OPERA.HK_YCHOICE_CONFIG_TASKS.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.HK_YCHOICE_CONFIG_TASKS.TASK_CODE **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK.TASK_CODE **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.ROOM_CATEGORY_FACILITY_TASKS.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.ROOM_CATEGORY_FACILITY_TASKS.FACILITY_TASK **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)