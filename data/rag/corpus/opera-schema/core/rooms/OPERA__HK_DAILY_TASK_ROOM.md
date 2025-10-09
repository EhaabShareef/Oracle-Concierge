# OPERA.HK_DAILY_TASK_ROOM

## Columns
- `TASK_SEQ_NO` (NUMBER) **NOT NULL** – Internal task id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room number for the task
- `CREDITS` (NUMBER) – Number of credits for the task
- `CREDITS_REM` (VARCHAR2) – Remarks for the credits
- `ROOM_INSTRUCTIONS` (VARCHAR2) – Instructions for the room task
- `TURNDOWN` (VARCHAR2) – Turndown service Y/N
- `SERVICE_TIME` (VARCHAR2) – Turndown service time
- `AUTO_ASSIGNED_YN` (VARCHAR2) – Room was assigned to this task sheet as a part of the automatic assignment process.
- `ASSIGNMENT_CODE` (VARCHAR2) – Code indicating why this room was assigned to this task sheet.
- `ASSIGNMENT_COMMENTS` (VARCHAR2) – Additional comments why this room was assigned to this task sheet.
- `RESVN_ROOM` (VARCHAR2) – Component Suite / Room number that is booked for the reservation that currently occupies the physical room.
- `TURNDOWN_EXTRAS_YN` (VARCHAR2) – Indicates if extra turndown services are applicable.
- `HK_EXPECTED_SERVICE_TIME` (VARCHAR2) – Expected Start Time for housekeeping task(s) (HH24:MI format)
- `CREDIT_FROM_SPECIALS` (NUMBER) – Credits based on Specials attached to the reservation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.TASK_SEQ_NO **constraint** OPERA.HK_DAILY_TASK_ROOM.TASK_SEQ_NO (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.RESORT **constraint** OPERA.HK_DAILY_TASK_ROOM.RESORT (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.ROOM **constraint** OPERA.HK_DAILY_TASK_ROOM.ROOM (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM.TASK_SEQ_NO **constraint** OPERA.RESORT_HK_DAILY_TASK.TASK_SEQ_NO (confidence 0.9)