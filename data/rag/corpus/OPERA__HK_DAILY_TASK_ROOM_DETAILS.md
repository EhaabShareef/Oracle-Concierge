# OPERA.HK_DAILY_TASK_ROOM_DETAILS

## Columns
- `TASK_SEQ_NO` (NUMBER) **NOT NULL** – Task Sheet ID.
- `CREDITS` (NUMBER) – Credits.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `PRIORITY` (NUMBER) – Task Assignment Priority.
- `ROOM` (VARCHAR2) **NOT NULL** – Room.
- `TASK_CODE` (VARCHAR2) **NOT NULL** – Housekeeping Task.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `AUTO_ASSIGNED_YN` (VARCHAR2) – Flag to indicate if this task was assigned during automatic breakout.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.TASK_SEQ_NO **constraint** OPERA.HK_DAILY_TASK_ROOM.TASK_SEQ_NO (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.RESORT **constraint** OPERA.HK_DAILY_TASK_ROOM.RESORT (confidence 0.9)
- OPERA.HK_DAILY_TASK_ROOM_DETAILS.ROOM **constraint** OPERA.HK_DAILY_TASK_ROOM.ROOM (confidence 0.9)