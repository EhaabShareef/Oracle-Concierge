# OPERA.CURRENCY_EXCHANGE_RATES_JRNL

## Columns
- `BEGIN_DATE` (DATE) – The date this record becomes valid for use in the system.
- `EXCHANGE_RATE` (NUMBER) – Exchange Rate.
- `LOCK_RATE_YN` (VARCHAR2) – Not used
- `COMMENTS` (VARCHAR2) – The comments for this exchange rate
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `EXCHANGE_RATE_TYPE` (VARCHAR2) – Exchange Rate Type.
- `BASE_CURR_CODE` (VARCHAR2) – Base Currency.
- `CURRENCY_CODE` (VARCHAR2) – The currency that owns these exchange rates
- `OLD_CURR_ACTION_ID` (NUMBER) – Internal action id to represent the old action
- `BUY_COMM_PERC` (NUMBER) – Percentage applied to exchange rate when buying foreign currency.
- `SELL_COMM_PERC` (NUMBER) – Percentage applied to exchange rate when selling foreign currency.
- `SELL_EXCHANGE_RATE` (NUMBER) – Exchange rate used when selling foreign currency.
- `BUY_FOREIGN_EXCHANGE_RATE` (NUMBER) – Buy Exchange rate in Foreign currency amount.
- `JRNL_USER` (NUMBER) – Stores the last User ID who made changes to the current record.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `GUID` (RAW) – Unique Row Identifier.
- `SYSTEM_DATE` (DATE) – Stores system date and time of transaction.
- `JRNL_BUSINESS_DATE` (DATE) – Stores current business date.
- `CURR_ACTION_ID` (NUMBER) – Action id to identify the action on the exchange rate.
- `SELL_FOREIGN_EXCHANGE_RATE` (NUMBER) – Sell Exchange rate in Foreign currency amount.

## Synonyms
- opera (weight 4.789999999999991)