# OPERA.OCRM_CAMPAIGN_DATE_DIM

## Columns
- `END_DATE` (DATE) **NOT NULL** – End datetime for which the fact is recorded.
- `DATE_TYPE` (VARCHAR2) **NOT NULL** – Type of date. DAY,MONTH or YEAR.
- `DATE_CODE` (VARCHAR2) **NOT NULL** – Text format for the date.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DATE_ID` (NUMBER) **NOT NULL** – Date id is the identifies time period for the recorded period.
- `START_DATE` (DATE) **NOT NULL** – Start datetime for which the fact is recorded.

## Synonyms
- opera (weight 4.789999999999991)