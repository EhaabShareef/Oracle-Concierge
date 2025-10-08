# OPERA.AR_CREDIT_CARD_SETTLE_JRNL

## Columns
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `TRX_NO` (NUMBER) – Transaction number (from financial_transactions)  of the settlement transaction to the AR credit card.
- `INVOICE_NO` (NUMBER) – Internal number to identify the Invoice number.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – User who last updated this record
- `UPDATE_TYPE` (VARCHAR2) – Type of update. [D]elete, [U]pdate.
- `UPDATE_REASON` (VARCHAR2) – Reason for update.

## Synonyms
- opera (weight 4.789999999999991)