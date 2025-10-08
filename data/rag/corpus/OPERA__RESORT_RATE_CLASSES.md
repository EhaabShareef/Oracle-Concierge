# OPERA.RESORT_RATE_CLASSES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CLASS` (VARCHAR2) **NOT NULL** – The rate class which is valid for this property - Retrofitted
- `DESCR` (VARCHAR2) – Description of the rate class
- `BEGIN_DATE` (DATE) – Start date of the rate class
- `END_DATE` (DATE) – End date of the rate class
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `RESORT_RESORT` (VARCHAR2) – Property code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_RATE_CATEGORY.RESORT **constraint** OPERA.RESORT_RATE_CLASSES.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_CATEGORY.RATE_CLASS **constraint** OPERA.RESORT_RATE_CLASSES.RATE_CLASS (confidence 0.9)
- OPERA.RESORT_RATE_CLASSES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)