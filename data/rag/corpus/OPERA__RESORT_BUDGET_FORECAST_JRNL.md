# OPERA.RESORT_BUDGET_FORECAST_JRNL

> Budget and Forecast Details per Property.

## Columns
- `BUDGET_TYPE` (VARCHAR2) **NOT NULL** – Type of Budget Data. Valid Values are : BUDGET or FORECAST.
- `BUDGET_CODE_VALUE` (VARCHAR2) **NOT NULL** – Budget Code. Can be either Market Code, Transaction Code or Custom Code. Depends on field Budget Code Type.
- `START_DATE` (DATE) **NOT NULL** – Start Date.
- `END_DATE` (DATE) **NOT NULL** – End Date.
- `PERIOD_TYPE` (VARCHAR2) **NOT NULL** – Period Type for this row. Valid Values are : MONTH or DAY
- `REVENUE` (NUMBER) – Revenue for this Budget or Forecast.
- `ROOM_NIGHTS` (NUMBER) – Room Nights for this Budget or Forecast.
- `LOCKED_YN` (VARCHAR2) – Indicates if Budget is locked.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `INSERT_DATE` (DATE) **NOT NULL** – Inserted Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACCOUNTING_YEAR` (NUMBER) **NOT NULL** – Accounting Year.
- `ACCOUNTING_TYPE` (VARCHAR2) **NOT NULL** – Accounting Period used by the Property. Valid Values are : CALENDAR or FISCAL.
- `BUDGET_CODE_TYPE` (VARCHAR2) **NOT NULL** – Type of Budget Code. Valid Values are : MARKET or TRXCODE or CUSTOM.

## Synonyms
- opera (weight 4.789999999999991)