# OPERA.ORMS_ALLOTMENT_CUSTOM_PATTERN

## Columns
- `PATTERN_ID` (NUMBER) **NOT NULL** – Primary key to identify one pattern uniquely.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Allotment id to indentify allotment.
- `BEGIN_DATE` (DATE) **NOT NULL** – Start date of the pattern.
- `END_DATE` (DATE) **NOT NULL** – End date of the pattern.
- `DAY1` (VARCHAR2) **NOT NULL** – Is pattern applicable on First Day of Week? Yes/No.
- `DAY2` (VARCHAR2) **NOT NULL** – Is pattern applicable on Second Day of Week? Yes/No.
- `DAY3` (VARCHAR2) **NOT NULL** – Is pattern applicable on Third Day of Week? Yes/No.
- `DAY4` (VARCHAR2) **NOT NULL** – Is pattern applicable on Fourth Day of Week? Yes/No.
- `DAY5` (VARCHAR2) **NOT NULL** – Is pattern applicable on Fifth Day of Week? Yes/No.
- `DAY6` (VARCHAR2) **NOT NULL** – Is pattern applicable on Sixth Day of Week? Yes/No.
- `DAY7` (VARCHAR2) **NOT NULL** – Is pattern applicable on Seventh Day of Week? Yes/No.
- `FORECASTED_PCT` (NUMBER) – User defined forecasted percentage for this schedule.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)