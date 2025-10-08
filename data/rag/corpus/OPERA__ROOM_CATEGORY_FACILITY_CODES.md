# OPERA.ROOM_CATEGORY_FACILITY_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ROOM_CATEGORY` (VARCHAR2) – Room Category.
- `FACILITY_TASK` (VARCHAR2) **NOT NULL** – Facility task for which this code is used.
- `FACILITY_CODE` (VARCHAR2) **NOT NULL** – Facility code.
- `QUANTITY` (NUMBER) – Quantity used.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `FACILITY_TASK_SEQ` (NUMBER) – Synthetic Key of parent record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_CATEGORY_FACILITY_CODES.FACILITY_TASK_SEQ **constraint** OPERA.ROOM_CATEGORY_FACILITY_TASKS.FACILITY_TASK_SEQ (confidence 0.9)