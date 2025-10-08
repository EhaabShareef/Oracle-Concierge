# OPERA.UNIT_OF_TIME

## Columns
- `UOT_CODE` (VARCHAR2) **NOT NULL** – A unique code (for a given resort) to represent a unit of time
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Unit of time description
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `IN_DAYS` (NUMBER) – Number of  days equivalent to  this unit of time code
- `IN_HOURS` (NUMBER) – Number of hours  equivalent to  this unit of time code
- `IN_MINUTES` (NUMBER) – Number of  minutes equivalent to  this unit of time code
- `DURATION_IN_MINUTES` (NUMBER) **NOT NULL** – Total number of  minutes equivalent to  this unit of time code
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASKS.RESORT **constraint** OPERA.UNIT_OF_TIME.RESORT (confidence 0.9)
- OPERA.TASKS.RESPONSE_TIME_CODE **constraint** OPERA.UNIT_OF_TIME.UOT_CODE (confidence 0.9)
- OPERA.TASKS.CHAIN_CODE **constraint** OPERA.UNIT_OF_TIME.CHAIN_CODE (confidence 0.9)