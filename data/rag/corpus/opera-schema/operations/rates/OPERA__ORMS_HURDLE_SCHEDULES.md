# OPERA.ORMS_HURDLE_SCHEDULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `BEGIN_DATE` (DATE) – Schedule start date (compared with business date while evaluating schedule).
- `END_DATE` (DATE) – Schedule end date (compared with business date while evaluating schedule).
- `SCOPE_FROM` (NUMBER) – Number of days from business date to push hurdles to Opera.
- `SCOPE_TO` (NUMBER) – Number of days to business date to push hurdles to Opera.
- `DAY1` (VARCHAR2) **NOT NULL** – First Day of Week this schedule is applicable.
- `DAY2` (VARCHAR2) **NOT NULL** – Second Day of Week this schedule is applicable.
- `DAY3` (VARCHAR2) **NOT NULL** – Third Day of Week this schedule is applicable.
- `DAY4` (VARCHAR2) **NOT NULL** – Fourth Day of Week this schedule is applicable.
- `DAY5` (VARCHAR2) **NOT NULL** – Fifth Day of Week this schedule is applicable.
- `DAY6` (VARCHAR2) **NOT NULL** – Sixth Day of Week this schedule is applicable.
- `DAY7` (VARCHAR2) **NOT NULL** – Seventh Day of Week this schedule is applicable.
- `PREVAILING_YN` (VARCHAR2) **NOT NULL** – Is this schedule applied to prevailing rate pushing also.
- `DAILY_YN` (VARCHAR2) **NOT NULL** – Is this schedule applied to daily rates pushing also.
- `BAR_YN` (VARCHAR2) **NOT NULL** – Is this schedule applied to bar by los rate pushing also.
- `SCH_TYPE` (VARCHAR2) **NOT NULL** – Type of this schedule (F- Frequency / T - Exact time of the Day).
- `SCH_FREQUENCY` (NUMBER) – How frequently the Hurdle needs to be pushed.
- `SCH_FREQUENCY_TYPE` (VARCHAR2) – Frequency type of the scheduled Hurdle push. Values will be either M-Minute or D-Day.
- `SCH_DETAIL_ID` (NUMBER) – Detail ID for schedule type T. Join with table ORMS_HURDLE_SCHEDULE_TM
- `LAST_RUN_DATE` (DATE) – When hurdle was pushed last time due to this schedule.
- `NEXT_RUN_DATE` (DATE) – What is calculated next run time for Hurdle Push.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – User defined description for this schedule.
- `SEASON_CODE` (VARCHAR2) – Season code this schedule applied to.
- `SCHEDULE_CODE` (VARCHAR2) **NOT NULL** – User defined code for this schedule. This column identifies the schedule uniquely.

## Synonyms
- opera (weight 4.789999999999991)