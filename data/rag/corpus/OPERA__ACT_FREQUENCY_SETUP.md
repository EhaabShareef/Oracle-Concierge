# OPERA.ACT_FREQUENCY_SETUP

## Columns
- `FREQUENCY_ID` (NUMBER) **NOT NULL** – Unique Sequence ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ACT_LINK` (NUMBER) **NOT NULL** – Activity ID to which this frequency record is linked to.
- `END_DATE` (DATE) – The night process will create activities between start_date and end_date.
- `FREQUENCY` (VARCHAR2) **NOT NULL** – Internal code that determines in which frequency pattern activities are created.
- `GENERATE_BEFORE` (NUMBER) – Number of days before the activity should be generated.
- `FIRST_RECURRENCE` (DATE) – First recurrence date for the next activity creation when this frequency runs.
- `LAST_EXECUTION` (DATE) – Last system date when the frequency was executed and activities created.
- `NEXT_RECURRENCE` (DATE) – Next recurrence date for the next activity creation.
- `LAST_RECURRENCE` (DATE) – Last recurrence date of the created activity.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `START_DATE` (DATE) **NOT NULL** – The night process will create activities between start_date and end_date.

## Synonyms
- opera (weight 4.789999999999991)