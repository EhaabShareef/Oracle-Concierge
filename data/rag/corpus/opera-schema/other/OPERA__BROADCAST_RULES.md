# OPERA.BROADCAST_RULES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this chain.  The primary key for this table.
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Name Type. Individual, Group, Travel Agent, Source, Group etc.
- `BROADCAST_YN` (VARCHAR2) **NOT NULL** – The indicator if the broadcast of a specific type should occur.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BROADCAST_RULES.NAME_TYPE **constraint** OPERA.NAME$_CLASS.NAME_TYPE (confidence 0.9)
- OPERA.BROADCAST_RULES.CHAIN_CODE **constraint** OPERA.CHAIN_CODE.CHAIN_CODE (confidence 0.9)