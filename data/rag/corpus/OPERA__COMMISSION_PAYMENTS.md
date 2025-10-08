# OPERA.COMMISSION_PAYMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TRAVEL_AGENT_ID` (NUMBER) **NOT NULL** – TA/Source ID
- `PAYMENT_DATE` (DATE) – Date of the payment
- `PAYMENT_METHOD` (VARCHAR2) – Whether 'CHK' or 'EFT'
- `APPROVED_BY` (VARCHAR2) – Not Used
- `COMMISSION_AMOUNT` (NUMBER) – Indicates Net Commission Amount payable to TA/Source
- `INSERT_USER` (NUMBER) – The user that created the record
- `VAT_PERCNT` (NUMBER) – Tax Percent to TA/Source on Commission
- `TOTAL_CHECK_AMT` (NUMBER) – TA/Source's Commission + Tax
- `BATCH_ID` (NUMBER) – Internal id
- `UPDATE_DATE` (DATE) – The date the record was modified
- `PAYMENT_ID` (NUMBER) **NOT NULL** – Unique ID used for individual TAs when they paid.
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CHECK_REGISTER.TA_PAYMENT_ID **constraint** OPERA.COMMISSION_PAYMENTS.PAYMENT_ID (confidence 0.9)
- OPERA.COMPUTED_COMMISSIONS.PAYMENT_ID **constraint** OPERA.COMMISSION_PAYMENTS.PAYMENT_ID (confidence 0.9)
- OPERA.COMMISSION_PAYMENTS.TRAVEL_AGENT_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)