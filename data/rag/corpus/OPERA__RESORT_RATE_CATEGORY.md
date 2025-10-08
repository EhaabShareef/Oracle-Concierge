# OPERA.RESORT_RATE_CATEGORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CATEGORY` (VARCHAR2) **NOT NULL** – The rate category which is valid for this property.
- `DESCR` (VARCHAR2) – Description of the rate category
- `RATE_CLASS` (VARCHAR2) **NOT NULL** – Rate class for the rate category
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `RATE_TIER` (VARCHAR2) – The rate tier to which this rate category belongs.
- `END_DATE` (DATE) – The ending date on which this record is invalid for use by the system
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DISPLAY_DEFAULT_YN` (VARCHAR2) – Internal
- `DISPLAY_SET` (VARCHAR2) – Internal
- `EXPORT_BUCKET_CODE` (VARCHAR2) – Revenue Bucket Code
- `BEGIN_DATE` (DATE) – The beginning date on which this record is valid for use by the system

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RESORT_RATE_CATEGORY.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.RATE_CATEGORY **constraint** OPERA.RESORT_RATE_CATEGORY.RATE_CATEGORY (confidence 0.9)
- OPERA.RESORT_RATE_CATEGORY.RESORT **constraint** OPERA.RESORT_RATE_CLASSES.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_CATEGORY.RATE_CLASS **constraint** OPERA.RESORT_RATE_CLASSES.RATE_CLASS (confidence 0.9)
- OPERA.RESORT_RATE_CATEGORY.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)