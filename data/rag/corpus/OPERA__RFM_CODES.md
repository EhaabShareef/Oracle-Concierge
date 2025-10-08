# OPERA.RFM_CODES

## Columns
- `RFM_CODE` (VARCHAR2) **NOT NULL** – Code to identify RFM record.
- `DESCRIPTION` (VARCHAR2) – User description for RFM code.
- `CALCULATION_BASED_ON` (VARCHAR2) **NOT NULL** – Flag indicating if the calculation is base off arrival or departure dates.
- `CALCULATION_PERIOD` (VARCHAR2) **NOT NULL** – Valid values are ROLLING_MONTHS and CALENDAR_MONTHS.
- `CALCULATION_MONTHS` (NUMBER) – Time period of RFM rule to apply.
- `CALENDAR_MONTH` (NUMBER) – Month when the calendar year ends.
- `RFM_FORMULA` (VARCHAR2) **NOT NULL** – Formula to compute RFM value.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RFM_CODE_DETAILS.CHAIN_CODE **constraint** OPERA.RFM_CODES.CHAIN_CODE (confidence 0.9)
- OPERA.RFM_CODE_DETAILS.RFM_CODE **constraint** OPERA.RFM_CODES.RFM_CODE (confidence 0.9)