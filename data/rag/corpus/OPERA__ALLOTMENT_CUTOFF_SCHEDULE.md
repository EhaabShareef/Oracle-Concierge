# OPERA.ALLOTMENT_CUTOFF_SCHEDULE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique Business Block ID.
- `CUTOFF_DATE` (DATE) **NOT NULL** – Date the cutoff process will run.
- `CUTOFF_ROOMS1` (NUMBER) – Number of rooms that should be washed.
- `CUTOFF_ROOMS2` (NUMBER) – Number of rooms that should be washed for Occupancy 2.
- `CUTOFF_ROOMS3` (NUMBER) – Number of rooms that should be washed for Occupancy 3.
- `CUTOFF_ROOMS4` (NUMBER) – Number of rooms that should be washed  for Occupancy 4.
- `CUTOFF_SELL_ROOMS` (NUMBER) – Wash value for sell limits when the SELL LIMITS parameter is ON.
- `ROOM_CATEGORIES` (VARCHAR2) – List of Room Categories this schedule applies to.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `CUTOFF_PERC` (NUMBER) – Cutoff Percentage.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_CUTOFF_SCHEDULE.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_CUTOFF_SCHEDULE.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)