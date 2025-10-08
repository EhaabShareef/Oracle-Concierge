# OPERA.WO_PBX_IN

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `REQUESTED_DATE` (DATE) **NOT NULL** – Date on which this row is inserted
- `SEQUENCE_NO` (NUMBER) – Generated from wo_pbx_in_seqno
- `WO_NUMBER` (NUMBER) – Workorder number of work_orders table to which this record is referring to
- `PBX_IN_STRING` (VARCHAR2) **NOT NULL** – This is a string which contains all the info required to create/ modify a workorder

## Synonyms
- opera (weight 4.789999999999991)