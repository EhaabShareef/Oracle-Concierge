# OPERA.BUDGET_FORECAST_CODES

> Budget and Forecast Codes Configured by Property.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property.
- `BUDGET_CODE` (VARCHAR2) **NOT NULL** – Budget or Forecast Code Value.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `INSERT_DATE` (DATE) **NOT NULL** – Inserted Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Updated Date.
- `BUDGET_CODE_TYPE` (VARCHAR2) **NOT NULL** – Type of Code. Valid values are MARKET, TRXCODE, CUSTOM.

## Synonyms
- opera (weight 4.789999999999991)