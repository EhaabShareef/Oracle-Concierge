# OPERA.NAME$GOAL_REVTYPES

## Columns
- `GOAL_ID` (NUMBER) **NOT NULL** – Foreign Key into NAME$GOAL
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type Code
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `AMOUNT` (NUMBER) – Revenue Amount
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$GOAL_REVTYPES.GOAL_ID **constraint** OPERA.NAME$GOAL.GOAL_ID (confidence 0.9)