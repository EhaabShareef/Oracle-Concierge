# OPERA.RESORT_FEATURE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FEATURE` (VARCHAR2) **NOT NULL** – Feature code for this resort.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `FEATURE_TYPE` (VARCHAR2) – Future use
- `TYPE` (VARCHAR2) – Future use
- `DESCRIPTION` (VARCHAR2) – Description of the feature
- `HOURS` (VARCHAR2) – Hours of the feature
- `PRICE_RANGE` (VARCHAR2) – Price range of the feature
- `COMMENTS` (VARCHAR2) – Comments for the feature
- `BEGIN_DATE` (DATE) **NOT NULL** – Start date of the feature
- `END_DATE` (DATE) – Closing date of the feature
- `ORDER_BY` (NUMBER) – Display sequence

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_FEATURE.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)