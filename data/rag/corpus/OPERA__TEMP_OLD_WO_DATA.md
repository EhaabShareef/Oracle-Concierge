# OPERA.TEMP_OLD_WO_DATA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ACT_CLASS` (VARCHAR2) – Activity Class like TODO, APPOINTMENT
- `ACT_TYPE` (VARCHAR2) – Activity Type
- `ASSIGNED_TO` (NUMBER) – Emp number of the person to whom this work order is assigned to
- `AUTHOR` (NUMBER) – Author of the activity.
- `COMPLETED_BY` (NUMBER) – Emp number of the person who has completed the workorder
- `END_DATE` (DATE) – Activity End Date/Time
- `PRIORITY_CODE` (VARCHAR2) – Priority of the current work order
- `PRIVATE_YN` (VARCHAR2) – Private workorder/activity?
- `START_DATE` (DATE) – Activity Start Date/Time
- `TRACECODE` (VARCHAR2) – Activity Trace Code
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CREATED_DATE` (DATE) – Date on which this workorder is created
- `COMPLETED_DATE` (DATE) – Date on which the work order was completed
- `NOTES` (VARCHAR2) – Notes about the problem.which can be used by different employees working on this problem
- `WO_NUMBER` (NUMBER) **NOT NULL** – This is a unique number generated from sequence workorder_seqno.generated work_order number
- `CREATED_BY` (NUMBER) – Empnumber of the person who created this workorder

## Synonyms
- opera (weight 4.789999999999991)