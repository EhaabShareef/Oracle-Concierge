# OPERA.RESORT_DAY_TYPE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `DT_CODE` (VARCHAR2) **NOT NULL** – Day type code
- `DT_DESC` (VARCHAR2) **NOT NULL** – Day type description
- `DT_REMARKS` (VARCHAR2) – Day type remarks
- `DT_ADDER` (NUMBER) – Day type to be added for the date type
- `DT_MULTIPLIER` (NUMBER) – Day type to be multiplied for the date type
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `DT_COLOR` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_DAY_TYPE_DATES.RESORT **constraint** OPERA.RESORT_DAY_TYPE.RESORT (confidence 0.9)
- OPERA.RESORT_DAY_TYPE_DATES.DT_CODE **constraint** OPERA.RESORT_DAY_TYPE.DT_CODE (confidence 0.9)