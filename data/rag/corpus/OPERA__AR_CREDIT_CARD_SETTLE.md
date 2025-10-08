# OPERA.AR_CREDIT_CARD_SETTLE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `INVOICE_NO` (NUMBER) **NOT NULL** – Internal number to identify the Invoice number.
- `TRX_NO` (NUMBER) **NOT NULL** – Transaction number (from financial_transactions)  of the settlement transaction to the AR credit card.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR_CREDIT_CARD_SETTLE.TRX_NO **constraint** OPERA.FINANCIAL_TRANSACTIONS.TRX_NO (confidence 0.9)