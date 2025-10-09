# OPERA.ORMS_RESORT_QUOT_OFFSET

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `OFFSET_CODE` (VARCHAR2) **NOT NULL** – Offset Code for Group Analysis.
- `OFFSET_DESC` (VARCHAR2) **NOT NULL** – Offset Description.
- `OFFSET` (NUMBER) – Default Offset Percentage Value.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – Date this record was made inactive.
- `OFFSET_AMT` (NUMBER) – Default Offset Amount Value.
- `OFFSET_AMT_CALC_METHOD` (VARCHAR2) – Calculation method for offset amount value. "F" means determine the offset for each room (Flat Offset/Rooms Available) and then subtract this amount times the Rooms Requested for that grid from the grid amounts. "R" means flat offset configured is "per room" for the block, in which case we will simply subtract (Flat Offset * Rooms Requested) from the grid amounts.

## Synonyms
- opera (weight 4.789999999999991)