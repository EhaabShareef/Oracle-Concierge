# OPERA.CUSTOM_FACILITY_TASK_SCHEDULE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation ID.
- `RESERVATION_DATE` (DATE) **NOT NULL** – Reservation Date on which the task would occur.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room category of the reservation.
- `ROOM` (VARCHAR2) – Room number of the reservation.
- `FACILITY_TASK` (VARCHAR2) **NOT NULL** – Facility task.
- `CREDITS` (NUMBER) – Credits for this facility task.
- `INSERT_DATE` (DATE) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `FREQUENCY_DAYS` (NUMBER) – Frequency days.
- `PRIORITY` (NUMBER) – Priority number.
- `FREQUENCY` (VARCHAR2) – Frequency of the task.
- `MANDATORY_YN` (VARCHAR2) – Indicates if this Task is mandatory.
- `INSERT_USER` (NUMBER) – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESORT **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESV_NAME_ID **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESERVATION_DATE **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESERVATION_DATE (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.FACILITY_TASK **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.FACILITY_TASK (confidence 0.9)