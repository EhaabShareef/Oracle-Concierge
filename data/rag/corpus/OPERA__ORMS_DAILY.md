# OPERA.ORMS_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RECORD_DATE` (DATE) **NOT NULL** – Daily record date.
- `SEASON_CODE` (VARCHAR2) – Applicable season code for the date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CEILING_OOO_YN` (VARCHAR2) – This column identifies whether we should consider OOO rooms while calculating the Hurdle Ceiling. Y = ignore OOO rooms.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_DAILY.RESORT **constraint** OPERA.ORMS_SEASONS.RESORT (confidence 0.9)
- OPERA.ORMS_DAILY.SEASON_CODE **constraint** OPERA.ORMS_SEASONS.SEASON_CODE (confidence 0.9)