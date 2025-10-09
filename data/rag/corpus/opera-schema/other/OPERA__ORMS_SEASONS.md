# OPERA.ORMS_SEASONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `SEASON_DESC` (VARCHAR2) **NOT NULL** – User defined description for season.
- `DISPLAY_COLOR` (VARCHAR2) – User defined season color in hex value.
- `SEASON_CODE` (VARCHAR2) **NOT NULL** – User defined season code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_DAILY.RESORT **constraint** OPERA.ORMS_SEASONS.RESORT (confidence 0.9)
- OPERA.ORMS_DAILY.SEASON_CODE **constraint** OPERA.ORMS_SEASONS.SEASON_CODE (confidence 0.9)