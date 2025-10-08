# OPERA.RATE_CODE_STRATEGY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this record applies.
- `RATE_DATE` (DATE) **NOT NULL** – The date for which this record applies.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category ID value for which this record applies.
- `CONDITION_TYPE` (VARCHAR2) **NOT NULL** – Type of condition when the rate strategy gets applied.
- `CONDITION_VALUE` (NUMBER) **NOT NULL** – Value of the condition when the rate strategy gets applied.
- `INSERT_DATE` (DATE) **NOT NULL** – The date when this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date when this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated this record.
- `RATE_STRATEGY_ID` (NUMBER) **NOT NULL** – Links the rate strategy record which is associated with this rate code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_CODE_STRATEGY.RATE_STRATEGY_ID **constraint** OPERA.RATE_STRATEGY.RATE_STRATEGY_ID (confidence 0.9)