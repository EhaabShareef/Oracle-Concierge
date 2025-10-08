# OPERA.ORMS_YC_SEASON_STATS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Type ID.
- `SEASON_CODE` (VARCHAR2) **NOT NULL** – Season Code.
- `ONE_WEEK_BEGIN_DATE` (DATE) – First day of a selected week.
- `MAX_RATE` (NUMBER) – Max rate for selected season during one week.
- `MAX_RATE_CODE` (VARCHAR2) – Max rate code which Max rate comes from.
- `MIN_RATE` (NUMBER) – Min rate for selected season during one week.
- `MIN_RATE_CODE` (VARCHAR2) – Min rate code which Min rate comes from.
- `UPDATE_DATE` (DATE) – The date on which this report is generated.
- `UPDATE_USER` (NUMBER) – User who updated this record.

## Synonyms
- opera (weight 4.789999999999991)