# OPERA.CRO_FEATURES

## Columns
- `CRO_CODE` (VARCHAR2) **NOT NULL** – Internal CRO code
- `CRO_FEATURE` (VARCHAR2) **NOT NULL** – Code of the feature
- `DESCRIPTION` (VARCHAR2) – Description of the feature
- `ORDER_BY` (NUMBER) – Sort order of the feature
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `BEGIN_DATE` (DATE) – Start date of the feature
- `END_DATE` (DATE) – End date of the feature
- `INSERT_USER` (NUMBER) – The user that created the record
- `FEATURE_TYPE` (VARCHAR2) – Type of the feature
- `TYPE` (VARCHAR2) – Internal
- `PRICE_RANGE` (VARCHAR2) – Price range of the feature
- `HOURS` (VARCHAR2) – Hours the feature is available
- `COMMENTS` (VARCHAR2) – Comment for the feature
- `BLOB_ID` (NUMBER) – Image id for the feature
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CRO_FEATURES.CRO_CODE **constraint** OPERA.RESORT.RESORT (confidence 0.9)