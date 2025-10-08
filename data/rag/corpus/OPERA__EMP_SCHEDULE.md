# OPERA.EMP_SCHEDULE

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Internal No.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `STARTTIME` (DATE) **NOT NULL** – Time when scheduled job has to be started
- `ENDTIME` (DATE) **NOT NULL** – Time when scheduled job has to end
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `SCHEDULE_ID` (NUMBER) **NOT NULL** – Internal Seq No.
- `INSERT_DATE` (DATE) – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)