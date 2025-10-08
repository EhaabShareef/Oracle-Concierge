# OPERA.TASKITEMS

## Columns
- `EST_TIME` (NUMBER) – Estimated Time to Complete the task
- `LAST_GENERATED_DATE` (DATE) – Date when this taskitem was generated to workorder lately
- `DEPT_ID` (VARCHAR2) – Department to which this work is related to
- `TYPE_CODE` (VARCHAR2) – Task Type
- `FIRST_DUE_DATE` (DATE) – Date due when this work has to be generated first
- `FREQUENCY` (VARCHAR2) – Repetition Interval of the work from the start date specified to the end date
- `LAST_MAINT_DATE` (DATE) – Date when this task was maintained on the plant asset
- `MAINTAINED_BY` (NUMBER) – Employee who maintained the task on the plant asset
- `NEXT_MAINT_DATE` (DATE) – Next Scheduled maintenance date of this task
- `IN_HOUSE_YN` (VARCHAR2) **NOT NULL** – Whether the task can be completed by Inhouse employees
- `TASKITEM_NUMBER` (NUMBER) **NOT NULL** – Internal No
- `NOTES` (VARCHAR2) – Information on the task
- `PRE_ASSIGNED_TO` (NUMBER) – Employee Id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TASK_CODE` (NUMBER) **NOT NULL** – Task to be performed on the plant asset
- `PLANT_ITEM_CODE` (VARCHAR2) – Plant Asset Name attached
- `EST_UOT_CODE` (VARCHAR2) – Estimated task completion time unit of time code.
- `START_DATE` (DATE) – Date on which this repetitive generation of workorders for the tasks attached to plant items start
- `END_DATE` (DATE) – Date on which this repetitive generation of workorders for the tasks attached to plant items end
- `PURPOSE` (VARCHAR2) – Purpose of the task
- `DURATION` (NUMBER) – Duration of the Task
- `DURATION_TIME_CODE` (VARCHAR2) – Duration Measured in unit of time
- `PRIVATE_YN` (VARCHAR2) – Private Task (Y/N)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `FOLDER_NAME` (VARCHAR2) – Name of the folder where folder means  One Task being attached to  Many Plant Items and One Plant having Many Tasks scheduled at a time

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASKITEMS_ROOMS.RESORT **constraint** OPERA.TASKITEMS.RESORT (confidence 0.9)
- OPERA.TASKITEMS_ROOMS.TASKITEM_NUMBER **constraint** OPERA.TASKITEMS.TASKITEM_NUMBER (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.TASKITEMS.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.TASKITEM_NUMBER **constraint** OPERA.TASKITEMS.TASKITEM_NUMBER (confidence 0.9)