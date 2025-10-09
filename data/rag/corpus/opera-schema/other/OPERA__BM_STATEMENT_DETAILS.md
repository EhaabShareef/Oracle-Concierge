# OPERA.BM_STATEMENT_DETAILS

> Property.

## Columns
- `STATEMENT_ID` (NUMBER) **NOT NULL** – Link to bm_statements.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Link to bm_statements.
- `SEQ` (NUMBER) **NOT NULL** – Order of statement lines.
- `CHANNEL_TYPE` (VARCHAR2) – Channel Type.
- `CHANNEL` (VARCHAR2) – Channel.
- `QTY` (NUMBER) – Number of Units (transactions, rooms or properties).
- `UNIT_PRICE` (NUMBER) – Price per Unit.
- `TIME_UNITS` (NUMBER) – Number of time units (months).
- `CURRENCY` (VARCHAR2) – Currency Code (contract currency)
- `NOTE` (VARCHAR2) – Note.
- `TRX_CODE` (VARCHAR2) – Export Transaction Code.
- `RANGE` (VARCHAR2) – Range code applied.
- `MIN_RANGE` (NUMBER) – Transaction range applied.
- `MAX_RANGE` (NUMBER) – Transaction range applied.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `AR_NO` (VARCHAR2) **NOT NULL** – AR Number.
- `RESORT` (VARCHAR2) **NOT NULL** – Property.
- `ORDER_BY` (NUMBER) – Order by this value. Initially equal to SEQ, but can be changed.
- `AMOUNT` (NUMBER) – Amount for the row, in original currency per contract (CURRENCY).
- `INVOICE_AMOUNT` (NUMBER) – Amount per line converted into invoice currency (invoice_currency).
- `INVOICE_CURRENCY` (VARCHAR2) – Currency of invoice.
- `TYPE` (VARCHAR2) – Type of fee (S-Setup, M-Maintenance, T-transaction, F-Fax Delivery, N-Minimum Fee, R-Rebate, M-Misc.).
- `PRICE_BASED_ON` (VARCHAR2) – Defines units prices are based on: number of transactions, number of rooms, number of properties.

## Synonyms
- opera (weight 4.789999999999991)