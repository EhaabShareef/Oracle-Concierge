# OPERA.FOLIO_PURGE_TRIAL_BALANCE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `TRX_DATE` (DATE) **NOT NULL** – Date of transaction
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction code
- `DEP_LED_DEBIT` (NUMBER) – Guest ledger debit amount
- `DEP_LED_CREDIT` (NUMBER) – Guest ledger credit amount
- `GUEST_LED_DEBIT` (NUMBER) – Deposit ledger debit amount
- `GUEST_LED_CREDIT` (NUMBER) – Deposit ledger credit amount
- `PACKAGE_LED_DEBIT` (NUMBER) – Package ledger debit amount
- `PACKAGE_LED_CREDIT` (NUMBER) – Package ledger credit amount
- `AR_LED_DEBIT` (NUMBER) – AR ledger debit amount
- `AR_LED_CREDIT` (NUMBER) – AR ledger credit amount
- `REVENUE` (NUMBER) – Revenue amount
- `TRX_AMOUNT` (NUMBER) – Transaction amount
- `NET_AMOUNT` (NUMBER) – Net amount
- `NON_REVENUE_AMT` (NUMBER) – Non revenue amount
- `INH_CREDIT` (NUMBER) – Inter hotel debit amount
- `INH_DEBIT` (NUMBER) – Inter hotel credit amount
- `OWNER_LED_CREDIT` (NUMBER) – Total credit amount of the Owner Ledger, for the key value of this record.
- `INTERNAL_DB_PAYMENTS` (NUMBER) – Internal DB settlement Amount for Invoices Created in A/R excluding Credit Card Compressions.
- `DEP_FOLIO_DEBIT` (NUMBER) – Deposit ledger debit of consumption records from Deposit Folios.
- `OWNER_LED_DEBIT` (NUMBER) – Total debit amount of the Owner Ledger, for the key value of this record.

## Synonyms
- opera (weight 4.789999999999991)