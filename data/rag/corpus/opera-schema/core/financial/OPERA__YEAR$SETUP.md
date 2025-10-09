# OPERA.YEAR$SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `YEAR_ID` (NUMBER) **NOT NULL** – Unique ID for the year.
- `YEAR_TYPE` (VARCHAR2) **NOT NULL** – Type of user-defined period setup, F=Fiscal, C=Calendar.
- `START_DATE` (DATE) **NOT NULL** – Start date of year.
- `END_DATE` (DATE) **NOT NULL** – End date of year.
- `YEAR` (NUMBER) – YEAR of the Fiscal Period as defined by user.
- `CALENDAR` (VARCHAR2) – Indicates the Calendar Code for this Calendar. Used by OBI.
- `UPDATE_DATE` (DATE) – Stores the date and time when this row was last created or updated.
- `UPDATE_USER` (NUMBER) – User who modified this row.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DESCRIPTION` (VARCHAR2) – Description of year, this can be any character expression, e.g. 2003/04.

## Synonyms
- opera (weight 4.789999999999991)