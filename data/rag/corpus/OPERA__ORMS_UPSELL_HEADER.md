# OPERA.ORMS_UPSELL_HEADER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `HEADER_ID` (NUMBER) **NOT NULL** – Internal ID.
- `UPSELL_RULE_CODE` (VARCHAR2) **NOT NULL** – User defined Upsell Rule Code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – ORMS Yield Category Code.
- `SEASON_CODE` (VARCHAR2) – ORMS Season Code.
- `BEGIN_DATE` (DATE) – Begin date of the rule.
- `END_DATE` (DATE) – End date of the rule.
- `DAY1` (VARCHAR2) – Valid for First Day of Week.
- `DAY2` (VARCHAR2) – Valid for Second Day of Week.
- `DAY6` (VARCHAR2) – Valid for Sixth Day of Week.
- `DAY7` (VARCHAR2) – Valid for Seventh Day of Week.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `DAY4` (VARCHAR2) – Valid for Fourth Day of Week.
- `DAY5` (VARCHAR2) – Valid for Fifth Day of Week.
- `DAY3` (VARCHAR2) – Valid for Third Day of Week.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_UPSELL_DETAILS.RESORT **constraint** OPERA.ORMS_UPSELL_HEADER.RESORT (confidence 0.9)
- OPERA.ORMS_UPSELL_DETAILS.HEADER_ID **constraint** OPERA.ORMS_UPSELL_HEADER.HEADER_ID (confidence 0.9)