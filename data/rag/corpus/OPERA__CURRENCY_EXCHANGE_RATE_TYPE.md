# OPERA.CURRENCY_EXCHANGE_RATE_TYPE

## Columns
- `EXCHANGE_RATE_TYPE` (VARCHAR2) **NOT NULL** – Exchange Rate Type.
- `EXCHANGE_YN` (VARCHAR2) – Indicates if it is an exchange type or not.
- `SETTLEMENT_YN` (VARCHAR2) – Indicates if it is a settlement type or not.
- `FORECAST_YN` (VARCHAR2) – Indicates if it is a Forecast type or not.
- `DESCRIPTION` (VARCHAR2) – Description
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `POSTING_YN` (VARCHAR2) – Indicates if it is a Posting type or not.
- `TA_COMM_YN` (VARCHAR2) – Whether it is Commission exchange or not.
- `MEMBERSHIP_YN` (VARCHAR2)
- `EXCHANGE_CHECK_YN` (VARCHAR2)
- `OCIS_ECERT_YN` (VARCHAR2) – Indicates if it is a OCIS E-Certificate or not.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)