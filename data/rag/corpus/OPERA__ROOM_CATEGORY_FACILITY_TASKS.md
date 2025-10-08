# OPERA.ROOM_CATEGORY_FACILITY_TASKS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ROOM_CATEGORY` (VARCHAR2) – Room Category to which this task is assigned.
- `FACILITY_TASK` (VARCHAR2) **NOT NULL** – Facility task assigned.
- `CREDITS` (NUMBER) – Credits assigned.
- `PRIORITY` (NUMBER) – Priority number.
- `FREQUENCY_DAYS` (NUMBER) – Number of days for frequency = 'E'.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `SPECIAL_REQUESTS` (VARCHAR2) – Comma delimited list of special request codes.
- `VIP_STATUSES` (VARCHAR2) – Comma delimited list of VIP status codes.
- `FACILITY_TASK_SEQ` (NUMBER) – Synthetic Key based on ROOM_TYPE_FACILITY_TASK_SEQ
- `DAY1` (VARCHAR2) – Y if the task applies to Day 1 of the week(Depends on NLS setting).
- `DAY2` (VARCHAR2) – Y if the task applies to Day 2 of the week(Depends on NLS setting).
- `DAY3` (VARCHAR2) – Y if the task applies to Day 3 of the week(Depends on NLS setting).
- `DAY4` (VARCHAR2) – Y if the task applies to Day 4 of the week(Depends on NLS setting).
- `DAY5` (VARCHAR2) – Y if the task applies to Day 5 of the week(Depends on NLS setting).
- `DAY6` (VARCHAR2) – Y if the task applies to Day 6 of the week(Depends on NLS setting).
- `DAY7` (VARCHAR2) – Y if the task applies to Day 7 of the week(Depends on NLS setting).
- `RATE_CODES` (VARCHAR2) – Comma delimited list of Rate Codes.
- `MOVEUP_PENULTIMATE_YN` (VARCHAR2) – Indicate if the task should be rescheduled to 1 day earlier when it is due 1 day before the day of departure.
- `CUSTOMIZE_PROMPT_YN` (VARCHAR2) – Flag indicates if the user should be prompted when a user customizes the schedule for a particular reservation.
- `CUSTOMIZE_PROMPT_TEXT` (VARCHAR2) – Free format text that will be displayed when a user customizes the schedule for a particular reservation.
- `MARKET_CODES` (VARCHAR2) – Comma delimited list of Market Codes.
- `FREQUENCY` (VARCHAR2) – Frequency, possible values: [A] - Every Day, [C] - Customized Schedule, [E] - Every x days, [F] - Arrival day Only, [L] - Departure day Only, [N] - Not Required, and [S] - Specific Days of the Week.
- `CYCLE_START_DAY` (NUMBER) – Stay day that the first task in this cycle will be applied. 0 will indicate that the task is due on the day of arrival. Cycle will repeat for every FREQUENCY_DAYS days after arrival.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_CATEGORY_FACILITY_CODES.FACILITY_TASK_SEQ **constraint** OPERA.ROOM_CATEGORY_FACILITY_TASKS.FACILITY_TASK_SEQ (confidence 0.9)
- OPERA.ROOM_CATEGORY_FACILITY_TASKS.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.ROOM_CATEGORY_FACILITY_TASKS.FACILITY_TASK **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)