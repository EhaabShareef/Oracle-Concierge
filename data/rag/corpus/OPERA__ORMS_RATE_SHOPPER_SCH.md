# OPERA.ORMS_RATE_SHOPPER_SCH

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – Rate Shopper Code.
- `SCHEDULE_CODE` (VARCHAR2) **NOT NULL** – User defined schedule code.
- `SCHEDULE_DESC` (VARCHAR2) **NOT NULL** – User defined schedule description.
- `BEGIN_DATE` (DATE) – Valid lower bound for this schedule.
- `END_DATE` (DATE) – Valid upper bound for this schedule.
- `DAY1` (VARCHAR2) **NOT NULL** – Schedule is valid for First Day of Week.
- `DAY2` (VARCHAR2) **NOT NULL** – Schedule is valid for Second Day of Week.
- `DAY3` (VARCHAR2) **NOT NULL** – Schedule is valid for Third Day of Week.
- `DAY4` (VARCHAR2) **NOT NULL** – Schedule is valid for Fourth Day of Week.
- `DAY5` (VARCHAR2) **NOT NULL** – Schedule is valid for Fifth Day of Week.
- `DAY6` (VARCHAR2) **NOT NULL** – Schedule is valid for Sixth Day of Week.
- `DAY7` (VARCHAR2) **NOT NULL** – Schedule is valid for Seventh Day of Week.
- `FREQUENCY_TYPE` (VARCHAR2) **NOT NULL** – How frequently the process should run. (H-Hourly/ D-Daily/ M-Monthly)
- `FREQUENCY` (NUMBER) – How frequently the process should run. (Null for Hourly, 0-23 for Daily and 1-12 for Monthly).
- `LAST_RUN_DATE` (DATE) – When webservice was called last time due to this schedule.
- `NEXT_RUN_DATE` (DATE) – Calculated estimated next run date for the webservice call.
- `TOTAL_DAYS` (NUMBER) **NOT NULL** – Parameter to pass to RST  for this schedule that how many days availability needs to fetch.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ARRIVAL_FROMDAYS` (NUMBER) **NOT NULL** – Parameter to pass to RST that which arrival date onwards system needs to query e.g. if this day says 10 means business_date+10 is arrival date.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RATE_SHOPPER_SCH.RESORT **constraint** OPERA.ORMS_RATE_SHOPPERS.RESORT (confidence 0.9)
- OPERA.ORMS_RATE_SHOPPER_SCH.SHOPPER_CODE **constraint** OPERA.ORMS_RATE_SHOPPERS.SHOPPER_CODE (confidence 0.9)