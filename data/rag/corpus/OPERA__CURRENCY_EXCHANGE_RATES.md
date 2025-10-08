# OPERA.CURRENCY_EXCHANGE_RATES

## Columns
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use in the system.
- `EXCHANGE_RATE` (NUMBER) – Exchange Rate.
- `LOCK_RATE_YN` (VARCHAR2) **NOT NULL** – Not used
- `COMMENTS` (VARCHAR2) – The comments for this exchange rate
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EXCHANGE_RATE_TYPE` (VARCHAR2) **NOT NULL** – Exchange Rate Type.
- `BASE_CURR_CODE` (VARCHAR2) **NOT NULL** – Base Currency.
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – The currency that owns these exchange rates
- `CURR_ACTION_ID` (NUMBER) – Action id to identify the action on the exchange rate.
- `BUY_COMM_PERC` (NUMBER) – Percentage applied to exchange rate when buying foreign currency.
- `SELL_COMM_PERC` (NUMBER) – Percentage applied to exchange rate when selling foreign currency.
- `SELL_EXCHANGE_RATE` (NUMBER) – Exchange rate used when selling foreign currency.
- `BUY_FOREIGN_EXCHANGE_RATE` (NUMBER) – Buy Exchange rate in Foreign Currency amount.
- `SELL_FOREIGN_EXCHANGE_RATE` (NUMBER) – Sell Exchange rate in Foreign Currency amount.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)