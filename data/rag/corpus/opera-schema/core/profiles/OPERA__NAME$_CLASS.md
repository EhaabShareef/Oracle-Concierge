# OPERA.NAME$_CLASS

## Columns
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Name Type. Individual, Group, Travel Agent, Source, Group etc.
- `NAME_CLASS` (VARCHAR2) **NOT NULL** – Not Used.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `DESCRIPTION` (VARCHAR2) – A description of the Name Type.
- `RELATION_CATEGORY` (VARCHAR2) **NOT NULL** – Module related to this Name Type whether it is used in PMS, S&C etc.
- `RELATION_ALLOWED_YN` (VARCHAR2) – Used in S&C Module.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BROADCAST_RULES.NAME_TYPE **constraint** OPERA.NAME$_CLASS.NAME_TYPE (confidence 0.9)