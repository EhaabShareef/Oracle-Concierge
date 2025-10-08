# OPERA.TEMPLATE_FEATURES

## Columns
- `DESCRIPTION` (VARCHAR2) – Description of the feature.
- `COMMENTS` (VARCHAR2) – Comments for the feature.
- `PRICE_RANGE` (VARCHAR2) – Price range of the feature.
- `HOURS` (VARCHAR2) – Hours and days the feature is available.
- `BEGIN_DATE` (DATE) – Start date of the feature.
- `END_DATE` (DATE) – Closing date of the feature.
- `ORDER_BY` (NUMBER) – Display sequence.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The use who last modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `TYPE` (VARCHAR2) – Type of feature either GENERAL or MEETING.
- `FEATURE_TYPE` (VARCHAR2) – Future use.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `FEATURE` (VARCHAR2) **NOT NULL** – Uniquely identifies a feature for a chain.

## Synonyms
- opera (weight 4.789999999999991)