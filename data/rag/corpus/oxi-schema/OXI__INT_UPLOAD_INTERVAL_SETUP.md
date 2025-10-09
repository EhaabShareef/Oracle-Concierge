# OXI.INT_UPLOAD_INTERVAL_SETUP

> Setup info for interval-based upload

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL**
- `MSGTYPE` (VARCHAR2) **NOT NULL**
- `INTERVAL` (NUMBER)
- `LASTSEND` (DATE)
- `PMS_RESORT` (VARCHAR2) **NOT NULL**
- `RANGE` (NUMBER)
- `ACTIVE_YN` (VARCHAR2)
- `INSERT_DATE` (DATE)
- `UPDATE_DATE` (DATE)
- `RESYNC_YN` (VARCHAR2)
- `LAST_RESYNC` (DATE)
- `FREQUENCY` (VARCHAR2) – Every day/week/month/year.
- `WHEN_TO_EXECUTE` (VARCHAR2) – Time of the day.
- `NEXT_DATE` (DATE) – Next run.
- `FUTURE` (NUMBER) – Range (days) shifted in the future (days).
- `DELTA_YN` (VARCHAR2) – Delta or full upload as selectable value fot the block module.

## Synonyms
- opera (weight 4.789999999999991)