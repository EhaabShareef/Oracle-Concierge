# OPERA.LM_PRICES

## Columns
- `PRICE_ID` (NUMBER) **NOT NULL** – Price ID
- `SERVICE_ID` (NUMBER) **NOT NULL** – Service ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `BEGIN_TIME_HH24MI` (VARCHAR2) **NOT NULL** – Four digit Begin Time in HH24MI format. Eg. 1520 means 3:20pm.
- `END_TIME_HH24MI` (VARCHAR2) **NOT NULL** – Four digit End Time in HH24MI format. Eg. 1520 means 3:20pm.
- `DAYOFWEEK` (VARCHAR2) – Day of the Week. Has a value of Y or N for each Day. Eg. NYYYYYN
- `PRICE` (NUMBER) **NOT NULL** – Price.
- `PRICE_DURATION` (NUMBER) – Minimum Duration.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date without time component.
- `END_DATE` (DATE) **NOT NULL** – End Time without time component.
- `PRICE_CODE` (VARCHAR2) **NOT NULL** – Price Code.
- `ALLOWED_OVERTIME_PERC` (NUMBER) – Indicates the Percentage of the price duration till which overtime is allowed. Eg. If price is $100 for 60min price duration and if this column value is set at 10% then there is no charge for 6min of overtime.

## Synonyms
- opera (weight 4.789999999999991)