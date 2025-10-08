# OPERA.RESORT_CUTOFF_SCHEDULE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `WASHCODE` (VARCHAR2) **NOT NULL** – Unique code to identify a Wash schedule.
- `CUTOFF_DAYS` (NUMBER) **NOT NULL** – Number of days prior to arrival.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CUTOFF_ROOMS1` (NUMBER) – Number of rooms that will be cutoff .
- `CUTOFF_ROOMS2` (NUMBER) – Number of rooms that will be cutoff for occupancy 2.
- `CUTOFF_ROOMS3` (NUMBER) – Number of rooms that will be cutoff for occupancy 3.
- `DESCRIPTION` (VARCHAR2) – Wash Code Description
- `CUTOFF_PERC` (NUMBER) – Percentage a block will be washed by.
- `CUTOFF_ROOMS4` (NUMBER) – Number of rooms that will be cutoff  for occupancy 4.
- `CUTOFF_SELL_ROOMS` (NUMBER) – Wash value for sell limits when the SELL LIMITS parameter is ON.

## Synonyms
- opera (weight 4.789999999999991)