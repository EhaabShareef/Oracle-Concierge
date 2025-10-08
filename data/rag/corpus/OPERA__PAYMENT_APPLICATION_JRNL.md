# OPERA.PAYMENT_APPLICATION_JRNL

## Columns
- `PAYMENT_APPLICATION_ID` (NUMBER) **NOT NULL** – Unique Sequence ID for each payment applications.
- `PAYMENT_TRX` (NUMBER) **NOT NULL** – Transaction no for which you want to pay for the other transactions.
- `APPLIED_AMT` (NUMBER) **NOT NULL** – Amount Applied. you can apply one payment partially to one transactions and partially to another transaction.
- `APPLIED_DATE` (DATE) **NOT NULL** – Date on which the payment was applied.
- `JRNL_OPERATION` (VARCHAR2) – Indicates U for Update and D for Delete.
- `JRNL_TIME` (DATE) – Timestamp of the current operation.
- `JRNL_DESC` (VARCHAR2) – Description/Notes for the Operation.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CASHIER_ID` (NUMBER) – Cashier ID that performed the apply payment operation.
- `LAST_UNAPPLIED_CASHIER` (NUMBER) – Cashier ID associated to the user that performed the unapply payment operation.
- `LAST_UNAPPLIED_USER` (NUMBER) – User ID that performed the unapply payment operation.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `CONSUMPTION_TRX` (NUMBER) **NOT NULL** – Transaction no for which you are applying to other transactions.

## Synonyms
- opera (weight 4.789999999999991)