# OPERA.NAME$_TAX_TYPES

## Columns
- `NAME_TAX_TYPE` (VARCHAR2) **NOT NULL** – Tax Type Code
- `DESCRIPTION` (VARCHAR2) – Description of Tax type
- `RESORT` (VARCHAR2) **NOT NULL**
- `COLLECTING_AGENT_YN` (VARCHAR2) – Y => Name Tax Type is a collecting agent
- `REPORT_EXEMPT_DAYS` (NUMBER) – Number of days after which the guest will be tax exempt. Only used for tax exempt report.
- `REPORT_TAX_PERC` (NUMBER) – Tax percentage. Only used for tax exempt report.
- `PRINT_AUTO_ADJUST_YN` (VARCHAR2) – Print auto adjust information for this tax type on the tax exempt report.
- `MIN_LENGTH_OF_STAY` (NUMBER) – Stores the minimum stay nights for each tax type. The reservation will be updated with the relevant tax type depending on the Length Of Stay.

## Synonyms
- opera (weight 4.789999999999991)