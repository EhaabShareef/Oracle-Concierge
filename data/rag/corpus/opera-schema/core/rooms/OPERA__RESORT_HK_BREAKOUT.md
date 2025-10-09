# OPERA.RESORT_HK_BREAKOUT

## Columns
- `HK_BREAKOUT_JOB_ID` (NUMBER) **NOT NULL** – Unique ID for each breakout job.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code this record belongs to.
- `TASK_DATE` (DATE) **NOT NULL** – Breakout Date.
- `AUTO_ASSIGNMENT_YN` (VARCHAR2) **NOT NULL** – Indicator if this breakout was created via Auto Assignment.
- `TASK_CODES_LIST` (VARCHAR2) **NOT NULL** – Comma separated list of task codes to be included in this breakout.
- `NUM_OF_ATTENDANTS` (NUMBER) – Number of Attendants.
- `ROOM_STATUS_LIST` (VARCHAR2) – Comma separated list of room statuses to be included in this breakout.
- `FO_STATUS_LIST` (VARCHAR2) – Comma separated list of Front Office statuses to be include in this breakout.
- `EXCLUDE_OWNER_ROOMS` (VARCHAR2) – Indicator if owner units should be excluded in the breakout.
- `ROOM_CLASS_LIST` (VARCHAR2) – Comma separated list of room classes to be included in this breakout.
- `MAXIMUM_CREDITS` (NUMBER) – Maximum Credits to assign to a Task Sheet.
- `RESV_STATUS_LIST` (VARCHAR2) – Comma separated list of reservation statuses to be included in this breakout.
- `EXCLUDE_CO_AFTER` (VARCHAR2) – Exclude reservations that are due to check out after this time from the breakout.
- `EXCLUDE_CO_BEFORE` (VARCHAR2) – Exclude reservations that are due to check out before this time from the breakout.
- `TASK_INSTRUCTION` (VARCHAR2) – specific task instructions to distribute to the attendants on the task sheet.
- `ATTENDANT_INSTRUCTION` (VARCHAR2) – specific attendant instructions to distribute to the attendants on the task sheet.
- `ROOM_INSTRUCTION` (VARCHAR2) – specific room instructions to distribute to the attendants on the task sheet.
- `EXCLUDE_VIP_LIST` (VARCHAR2) – Comma separated list of VIP statuses to be excluded in this breakout.
- `VIP_ONLY_YN` (VARCHAR2) – Only include reservations for guests that have a VIP code.
- `ASSIGNMENT_ORDER` (VARCHAR2) – Order in which the breakout will be done: [R]oom Number, [A]M Section, [P]M Section, [F]loor, [B]uilding, [H]ouskeeping Sequence, [AG]=AM section group, [PG]=PM section group
- `ISOLATED_RATE_CODES` (VARCHAR2) – Comma separated list of Rate codes that should be placed on a separate task sheet(s)
- `ISOLATED_ROOMS` (VARCHAR2) – Comma separated list of Rooms that should be placed on a separate task sheet(s)
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ADDITIONAL_WHERE_CLAUSE` (VARCHAR2) – Additional WHERE clause used for Turndowns.
- `STAYOVERS_FIRST_YN` (VARCHAR2) – Indicates if rooms for Stayover reservations are to be broken out prior to other rooms.
- `USE_PRIORITY_YN` (VARCHAR2) – Indicate if only the lowest priority housekeeping task should be applied. Default is 'Y' (Yes).
- `BREAKOUT_TYPE` (VARCHAR2) – Breakout Type: [F]acility Task Assignment, [S]imple Task Assignment, [T]urndown Task Assignment.
- `CREDITS_FLAG` (VARCHAR2) – Credits Flag: [N]one, Credits based on [R]oom, Credits based on [F]acility Task, Credits based on Facility Task [W]eighting.
- `EXCLUDE_OWNER_FF_OCCUPIED` (VARCHAR2) – Indicator if owner units occupied by owner/authorized users should be excluded in this breakout.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_DAILY_TASK.HK_BREAKOUT_JOB_ID **constraint** OPERA.RESORT_HK_BREAKOUT.HK_BREAKOUT_JOB_ID (confidence 0.9)
- OPERA.RESORT_HK_BREAKOUT_DETAILS.HK_BREAKOUT_JOB_ID **constraint** OPERA.RESORT_HK_BREAKOUT.HK_BREAKOUT_JOB_ID (confidence 0.9)