# OPERA.GTEMP_CASHIER_CLOSE

## Columns
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `RESORT_CURRENCY` (VARCHAR2) – Property local currency.
- `BUSINESS_DATE` (DATE) – Property current business date.
- `CURRENCY` (VARCHAR2) – Transaction Currency Code.
- `EXPECT_CASHIER_BALANCE` (NUMBER) – Expected balance.
- `ACTUAL_CASHIER_BALANCE` (NUMBER) – Actual balance.
- `CASHIER_CREDIT` (NUMBER) – Credit amount on the Cashier account.
- `CASHIER_DEBIT` (NUMBER) – Debit amount on the Cashier  account.
- `CASHIER_OPENING_BALANCE` (NUMBER) – Cashier Opening Balance.
- `TO_GENERAL_CASHIER` (NUMBER) – Amount transferred to general cashier.
- `TRX_TYPE` (VARCHAR2) – Transaction type: possible values: [CA,CH].
- `TRX_CODE` (VARCHAR2) – Transaction code which this transaction is posted against .
- `EXCHANGE_RATE` (NUMBER) – Currency Exchange Rate.
- `CASHIER_ID` (NUMBER) – The Cashier who is responsible for this transaction.
- `CLOSURE_NO` (NUMBER) – Uniquely identifies a particular cashier closure.
- `CASHIER_CREDIT_LOCAL` (NUMBER) – Credit amount on the Cashier account in local currency.
- `CASHIER_DEBIT_LOCAL` (NUMBER) – Debit amount on the Cashier account in local currency.
- `TO_GENERAL_CASHIER_LOCAL` (NUMBER) – Amount transferred to general cashier in local currency.
- `EXPECT_CASHIER_BALANCE_LOCAL` (NUMBER) – Expected balance in local currency.

## Synonyms
- opera (weight 4.789999999999991)