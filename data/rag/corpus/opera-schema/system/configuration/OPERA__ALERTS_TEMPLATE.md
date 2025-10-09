# OPERA.ALERTS_TEMPLATE

> This table is used to store Pre-defined Alert messages.

## Columns
- `ALERT_CODE` (VARCHAR2) **NOT NULL** – Alert code
- `DESCRIPTION` (VARCHAR2) – Dscription of alert
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ORDER_BY` (NUMBER) – Display sequence of the reservation alert.

## Synonyms
- opera (weight 4.789999999999991)