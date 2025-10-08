# OPERA.RATE_SEASON

## Columns
- `BEGIN_DATE` (DATE) – The day this record becomes valid for use by the system.
- `END_DATE` (DATE) – The day this record ceases to be valid for use by the system.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `SEASON_CODE` (VARCHAR2) **NOT NULL** – Internal season code
- `RATE_CODE` (VARCHAR2) – The rate code for which this record applies
- `DISPLAY_COLOR` (VARCHAR2) – Identifies the seasons with different colors
- `DESCRIPTION` (VARCHAR2) – Description of the rate season
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_RATE_PRODUCT_PRICES.RESORT **constraint** OPERA.RATE_SEASON.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.SEASON_CODE **constraint** OPERA.RATE_SEASON.SEASON_CODE (confidence 0.9)
- OPERA.RATE_SET.RESORT **constraint** OPERA.RATE_SEASON.RESORT (confidence 0.9)
- OPERA.RATE_SET.SEASON_CODE **constraint** OPERA.RATE_SEASON.SEASON_CODE (confidence 0.9)