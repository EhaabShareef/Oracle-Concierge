# OPERA.PERIOD$SETUP

## Columns
- `CODE` (VARCHAR2) **NOT NULL** – Setup Code or period number. Comparable periods in different year must have the same code.
- `START_DATE` (DATE) **NOT NULL** – Start date of this period
- `END_DATE` (DATE) **NOT NULL** – End date of this period
- `DESCRIPTION` (VARCHAR2) – Description of period
- `PARENT_PERIOD` (VARCHAR2) – Indicates the Parent Period of the current period scope. Used primarily in OBI. Eg. YEAR - QUARTER - MONTH -WEEK
- `UPDATE_DATE` (DATE) – Date and time when this row was created or last modified.
- `UPDATE_USER` (NUMBER) – Last User who modified this row.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `YEAR_ID` (NUMBER) **NOT NULL** – Unique ID for the year.
- `PERIOD_TYPE` (VARCHAR2) **NOT NULL** – Type of user-defined period setup.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PERIOD_SCOPE` (VARCHAR2) – Indicates Scope of the period. Eg. QUARTER - MONTH -WEEK. Used primarily in OBI.

## Synonyms
- opera (weight 4.789999999999991)