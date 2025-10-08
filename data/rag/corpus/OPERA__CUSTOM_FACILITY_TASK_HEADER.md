# OPERA.CUSTOM_FACILITY_TASK_HEADER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation ID.
- `FACILITY_TASK` (VARCHAR2) **NOT NULL** – Facility Task Code.
- `FREQUENCY_DAYS` (NUMBER) – Schedule Frequency (in Days).
- `CREDITS` (NUMBER) – Credits for this Facility Task.
- `PRIORITY` (NUMBER) – Priority for this Facility Task.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CUSTOM_FACILITY_TASK_HEADER.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_TASK_HEADER.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_HEADER.RESORT **constraint** OPERA.CUSTOM_FACILITY_TASK_HEADER.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_HEADER.RESV_NAME_ID **constraint** OPERA.CUSTOM_FACILITY_TASK_HEADER.RESV_NAME_ID (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_HEADER.FACILITY_TASK **constraint** OPERA.CUSTOM_FACILITY_TASK_HEADER.FACILITY_TASK (confidence 0.9)
- OPERA.CUSTOM_FACILITY_TASK_HEADER.RESORT **constraint** OPERA.RESORT_HK_TASKS.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_TASK_HEADER.FACILITY_TASK **constraint** OPERA.RESORT_HK_TASKS.TASK_CODE (confidence 0.9)