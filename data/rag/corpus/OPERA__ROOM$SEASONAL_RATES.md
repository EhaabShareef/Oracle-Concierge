# OPERA.ROOM$SEASONAL_RATES

## Columns
- `ROOM` (VARCHAR2)
- `RATECODE_ID` (NUMBER)
- `RATE_CODE` (VARCHAR2)
- `START_DATE` (DATE)
- `END_DATE` (DATE)
- `RATE_AMOUNT` (NUMBER)
- `INSERT_DATE` (DATE)
- `INSERT_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `RSR_ID` (NUMBER) **NOT NULL**
- `MIN_ADVANCE` (NUMBER) – Minimum number of days before the catering event date, that the space can be booked on the web.
- `MAX_ADVANCE` (NUMBER) – Maximum number of days before the catering event date , that the space can be booked on the web.
- `MINIMUM_REVENUE_YN` (VARCHAR2) – Specifies that minimum revenue should be enforced for this rate code.
- `MINIMUM_REVENUE` (NUMBER) – Minimum revenue amount needed to be booked.
- `RESORT` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)