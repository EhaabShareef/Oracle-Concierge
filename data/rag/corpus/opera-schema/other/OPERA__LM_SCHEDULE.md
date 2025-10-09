# OPERA.LM_SCHEDULE

> Stores the Valid / Open Time Schedule for Outlet and Resource.

## Columns
- `SCHEDULE_ID` (NUMBER) **NOT NULL** – Internal Sequence ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `OUTLET_CODE` (VARCHAR2) – Outlet Code.
- `RES_ID` (VARCHAR2) – Resource Code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Time of the Schedule.
- `END_DATE` (DATE) **NOT NULL** – End Time of the Schedule.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `END_TIME_HH24MI` (VARCHAR2) **NOT NULL**
- `DAYOFWEEK` (VARCHAR2) – Day of Week for this Schedule.
- `BEGIN_TIME_HH24MI` (VARCHAR2) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)