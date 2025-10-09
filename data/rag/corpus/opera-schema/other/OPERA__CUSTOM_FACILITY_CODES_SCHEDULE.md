# OPERA.CUSTOM_FACILITY_CODES_SCHEDULE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESERVATION_DATE` (DATE) **NOT NULL** – Reservation_Date for which the task would occur.
- `ROOM` (VARCHAR2) – Room number of the reservation.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room category of the reservation.
- `FACILITY_TASK` (VARCHAR2) **NOT NULL** – Facility task.
- `FACILITY_CODE` (VARCHAR2) **NOT NULL** – Facility code used for the facility task.
- `QUANTITY` (NUMBER) – Quantity of the facility code used.
- `INSERT_DATE` (DATE) – The user that created the record.
- `INSERT_USER` (NUMBER) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation ID for which this task code/task was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESORT **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESV_NAME_ID **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.RESERVATION_DATE **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.RESERVATION_DATE (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_SCHEDULE.FACILITY_TASK **constraint** OPERA.CUSTOM_FACILITY_TASK_SCHEDULE.FACILITY_TASK (confidence 0.9)