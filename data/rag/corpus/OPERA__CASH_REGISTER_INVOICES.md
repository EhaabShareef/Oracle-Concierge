# OPERA.CASH_REGISTER_INVOICES

## Columns
- `CASH_REGISTER_INV_NO` (NUMBER) **NOT NULL** – Internal sequence number for the Cash Register ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain Code.
- `TRANS_TYPE` (VARCHAR2) – Specifies the Transaction Type. Possible values: [I]nitial Invoice, [N]ormal Invoice, [Z]ero Invoice.
- `CASH_REGISTER_ID` (VARCHAR2) – The Cash Register ID assigned to OPERA workstations.
- `RESV_NAME_ID` (NUMBER) – Internal Reservation Name ID.
- `FOLIO_NO` (NUMBER) – Internal representation of Folio number.
- `FOLIO_TYPE` (VARCHAR2) – Specifies the Folio Type from financial_transactions for this invoice
- `QUEUE_NAME` (VARCHAR2) – Specifies the Queue name from financial_transactions for this invoice.
- `STATUS` (VARCHAR2) – Specifies the Status of this Invoice.
- `STATUS_CODE` (VARCHAR2) – Specifies the Status Code of this Invoice.
- `SIGNATURE_VALUE` (VARCHAR2) – Signature value returned by fiscal application for this Invoice.
- `STATION_ID` (VARCHAR2) – Specifies the Workstation ID.
- `RUNNING_TOTAL` (NUMBER) – Running total returned by fiscal application the Cash Register.
- `RECEIPT_NUMBER` (VARCHAR2) – Receipt number.
- `DEP_VALUE` (CLOB) – Data collection Log of the Cash Register ID.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INVOICE_DATE` (DATE) – Invoice date from the fiscal program.
- `BILL_NO` (NUMBER) – The value of the field BILL_NO taken from the table financial_transactions for the transaction to which this record applies.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CASH_REGISTER_INVOICES.CASH_REGISTER_ID **constraint** OPERA.CASH_REGISTER_CONFIG.CASH_REGISTER_ID (confidence 0.9)
- OPERA.CASH_REGISTER_INVOICES.RESORT **constraint** OPERA.CASH_REGISTER_CONFIG.RESORT (confidence 0.9)