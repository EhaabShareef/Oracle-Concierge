# OPERA.FACILITY_SCHEDULE_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation Name ID.
- `LAST_ROOM_MOVE` (DATE) – Date of last room move.
- `CUSTOMIZED_YN` (VARCHAR2) – Is the Schedule customized.
- `RESCHEDULE_START` (DATE) – Start date for rescheduling facility tasks.
- `YCH_START_DATE` (DATE) – Stores the date the guest opted into Your Choice housekeeping. Left blank if YCH started on Arrival date.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FACILITY_SCHEDULE_DATES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.FACILITY_SCHEDULE_DATES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)