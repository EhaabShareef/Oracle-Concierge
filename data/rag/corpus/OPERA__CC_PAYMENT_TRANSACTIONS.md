# OPERA.CC_PAYMENT_TRANSACTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `SEQ_NO` (NUMBER) **NOT NULL** – Links to CC$_TRANSACTION_LOG table.
- `PARAMETER_NAME` (VARCHAR2) – Parameter Name for which the value is stored.
- `PARAMETER_TYPE` (VARCHAR2) – Data Type of value: NUMBER, CHAR or DATE.
- `PARAMETER_VALUE` (VARCHAR2) – Actual parameter value.
- `BUSINESS_DATE` (DATE) – Business date of the transaction.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CC_PAYMENT_TRANSACTIONS.SEQ_NO **constraint** OPERA.CC$_TRANSACTION_LOG.SEQ_NO (confidence 0.9)