# OPERA.NAME$GOAL_DETAILS

## Columns
- `NGOAL_GOAL_ID` (NUMBER) **NOT NULL** – Parent ID from NAME$GOAL table
- `GOALTYPE_CODE` (VARCHAR2) **NOT NULL** – Goal Type Code, either Market Code or Trx Code
- `DETAIL_ID` (NUMBER) **NOT NULL** – Unique ID for this Detail record
- `ROOM_NIGHTS` (NUMBER) – Room Nights for defined Goal Type Code
- `ROOM_REVENUE` (NUMBER) – Room Revenue for defined Goal Type Code
- `ROOM_AVG_RATE` (NUMBER) – Average Room Rate for defined Goal Type Code
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INSERT_DATE` (DATE) – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$GOAL_DETAILS.NGOAL_GOAL_ID **constraint** OPERA.NAME$GOAL.GOAL_ID (confidence 0.9)