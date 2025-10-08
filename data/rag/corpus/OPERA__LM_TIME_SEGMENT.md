# OPERA.LM_TIME_SEGMENT

## Columns
- `TIME_PATTERN_CODE` (VARCHAR2) **NOT NULL** – Time Pattern Code.
- `TIME_SEGMENT_CODE` (VARCHAR2) **NOT NULL** – Time Segment Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `BEGIN_TIME_HH24MI` (VARCHAR2) **NOT NULL** – Begin Time in HH24MI format. Eg 1530 means 3.30pm.
- `END_TIME_HH24MI` (VARCHAR2) **NOT NULL** – End Time in HH24MI format. Eg 1530 means 3.30pm.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)