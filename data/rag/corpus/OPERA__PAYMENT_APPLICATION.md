# OPERA.PAYMENT_APPLICATION

## Columns
- `PAYMENT_APPLICATION_ID` (NUMBER) **NOT NULL** – Unique Sequence id for each payment applications.
- `CONSUMPTION_TRX` (NUMBER) **NOT NULL** – Transaction no for which you are applying to other transactions.
- `PAYMENT_TRX` (NUMBER) **NOT NULL** – Transaction no for which you want to pay for the other transactions.
- `APPLIED_AMT` (NUMBER) **NOT NULL** – Amount Applied. you can apply one payment partially to one transactions and partially to another transaction.
- `APPLIED_DATE` (DATE) **NOT NULL** – Date on which the payment was applied.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CASHIER_ID` (NUMBER) – Cashier ID that performed the apply payment operation.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PAYMENT_APPLICATION.PAYMENT_TRX **constraint** OPERA.FINANCIAL_TRANSACTIONS.TRX_NO (confidence 0.9)
- OPERA.PAYMENT_APPLICATION.CONSUMPTION_TRX **constraint** OPERA.FINANCIAL_TRANSACTIONS.TRX_NO (confidence 0.9)