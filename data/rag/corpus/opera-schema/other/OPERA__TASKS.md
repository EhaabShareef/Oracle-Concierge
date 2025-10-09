# OPERA.TASKS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESPONSE_TIME` (NUMBER) – Time within response is required for this task
- `RESPONSE_TIME_CODE` (VARCHAR2) – Unit of time for response
- `STATUS_AT_RESPONSE` (VARCHAR2) – At what status the task should at the time of response
- `RM_STATUS_AT_COMPLETION` (VARCHAR2) – Status of the room at the task completion
- `RM_STATUS_IF_OCCUPIED` (VARCHAR2) – Status of the room while it is being occupied by a guest
- `ALERT_PMS_USER_YN` (VARCHAR2) – When the room status changes should it be informed to the Front Desk Staff
- `TASK_CODE` (NUMBER) **NOT NULL** – Task Number
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the task
- `EST_TIME` (NUMBER) – Estimated time in which the task can be completed
- `NOTES` (VARCHAR2) – More information about the task like hints or tips to solve the problem
- `PRIORITY_CODE` (VARCHAR2) **NOT NULL** – Priority assigned to this task to be completed
- `CATEGORY_CODE` (VARCHAR2) **NOT NULL** – Work Category to which this task belongs to like HOU(HouseKeeping) , FRT (Front Desk)
- `TYPE_CODE` (VARCHAR2) **NOT NULL** – Task Type ( PM - Preventive Maintenance, QT - Quick Task....)
- `EST_UOT_CODE` (VARCHAR2) – Time estimated Unit of Measurement.
- `LANGUAGE_CODE` (VARCHAR2) – Not Used
- `FREQUENCY` (VARCHAR2) – Applicable only Prevenetive Maintenance Task the frequency in which this task has to repeat.
- `ACTIVE_YN` (VARCHAR2) – Whether the task is active or not (Y/N)
- `NOTIFY_YN` (VARCHAR2) – Whether this task canbe notified to pager or not
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `PMS_REASON_CODE` (VARCHAR2) – Reason for the task if it is related to Housekeeping task in PMS
- `RM_STATUS_AT_CREATION` (VARCHAR2) – Status of the Room when a workorder with  this task would be created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASKS.RESORT **constraint** OPERA.STATUS$CODE.RESORT (confidence 0.9)
- OPERA.TASKS.STATUS_AT_RESPONSE **constraint** OPERA.STATUS$CODE.STATUS_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.TASK_TYPES.RESORT (confidence 0.9)
- OPERA.TASKS.TYPE_CODE **constraint** OPERA.TASK_TYPES.TYPE_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.PRIORITIES.RESORT (confidence 0.9)
- OPERA.TASKS.PRIORITY_CODE **constraint** OPERA.PRIORITIES.PRIORITY_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.UNIT_OF_TIME.RESORT (confidence 0.9)
- OPERA.TASKS.RESPONSE_TIME_CODE **constraint** OPERA.UNIT_OF_TIME.UOT_CODE (confidence 0.9)
- OPERA.TASKS.CHAIN_CODE **constraint** OPERA.UNIT_OF_TIME.CHAIN_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.WORK_CATEGORIES.RESORT (confidence 0.9)
- OPERA.TASKS.CATEGORY_CODE **constraint** OPERA.WORK_CATEGORIES.CATEGORY_CODE (confidence 0.9)
- OPERA.TASK_TEMPLATE_DETAILS.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.TASK_TEMPLATE_DETAILS.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)
- OPERA.TASK_TRANSLATION.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.TASK_TRANSLATION.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)