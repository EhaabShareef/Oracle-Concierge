# OPERA.ORMS_COMPETITOR_WEIGHTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – Shopper Code.
- `COMPETITOR_RESORT` (VARCHAR2) **NOT NULL** – Competitor Resort.
- `WEIGHT_CODE` (VARCHAR2) **NOT NULL** – User defined code for the competitor Weight.
- `WEIGHT_DESC` (VARCHAR2) **NOT NULL** – User defined description for the competitor Weight.
- `SEASON_CODE` (VARCHAR2) **NOT NULL** – Season Code.
- `DAY1` (VARCHAR2) **NOT NULL** – First Day of Week.
- `DAY2` (VARCHAR2) **NOT NULL** – Second Day of Week.
- `DAY3` (VARCHAR2) **NOT NULL** – Third Day of Week.
- `DAY4` (VARCHAR2) **NOT NULL** – Fourth Day of Week.
- `DAY5` (VARCHAR2) **NOT NULL** – Fifth Day of Week.
- `DAY6` (VARCHAR2) **NOT NULL** – Sixth Day of Week.
- `DAY7` (VARCHAR2) **NOT NULL** – Seventh Day of Week.
- `WEIGHTS` (NUMBER) **NOT NULL** – Weights in percentage between 0 to 100.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)