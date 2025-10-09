# OPERA.CHECK_LEDGERS_LOG

> This is the detail table with records generated during imbalance analysis.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TABLE_UPDATED` (VARCHAR2) – The table which is updated/inserted/deleted.
- `TRX_DATE` (DATE) – The date on which the transaction gets posted ..
- `TRX_NO` (NUMBER) – Primary key of the financial_transactions table.
- `FOLIO_NO` (NUMBER) – Internal representation of Folio Number.
- `BILL_NO` (NUMBER) – Folio Number.
- `INVOICE_NO` (NUMBER) – Internal Number to identify the Invoice Number.
- `ORIGINAL_ACCOUNT_CODE` (NUMBER) – AR Account Number where the transaction was originated.
- `CHANGE_TYPE` (VARCHAR2) – Type of change based on the selection on the balance form.
- `CHANGE_DESCRIPTION` (VARCHAR2) – Detailed change description for balance fix.
- `PROCEDURE_NAME` (VARCHAR2) – Proceduce which updated the data..
- `CHANGE_USER` (NUMBER) **NOT NULL** – The user that changed the record.
- `CHANGE_DATE` (TIMESTAMP(6)) **NOT NULL** – Date of the correction / analysis.
- `CHAIN_CODE` (VARCHAR2) – Chain Code where the log entry was originated.
- `LOG_CHECK_SEQ_NO` (NUMBER) – Oracle Sequence to uniquely identify this record.
- `LOG_OPERATION_SEQ_NO` (NUMBER) – Oracle sequence for the operation.
- `ACCOUNT_NO` (VARCHAR2) – Account Number to link with an AR Account.
- `RATE_CODE` (VARCHAR2) – The rate code for the current posting.
- `PRODUCT` (VARCHAR2) – Product Code.
- `ROOM` (VARCHAR2) – Room Number.
- `TRX_CODE` (VARCHAR2) – Transaction code against which the transaction is posted.
- `QUEUE_NAME` (VARCHAR2) – Name of the printer queue.
- `PREVIOUS_AMOUNT` (NUMBER) – Amount before Imbalance Analysis fix.
- `CORRECTED_AMOUNT` (NUMBER) – Amount after Imbalance Analysis fix.
- `LEDGER_FIXED` (VARCHAR2) – Ledger which is fixed by the Imbalance Analysis tool.
- `ACTION_PERFORMED` (VARCHAR2) – Action performed by the Imbalance Analysis tool i.e. CREATED, UPDATED, or DELETED.
- `DATE_OF_OPERATION` (DATE) **NOT NULL** – Date of operation.
- `ORIGINAL_RESV_NAME_ID` (NUMBER) – Internal Reservation ID where the transaction was originated.
- `ACCOUNT_CODE` (NUMBER) – AR Account Number.
- `FOLIO_TYPE` (VARCHAR2) – Foio Type. It has been added for country specific requirements.
- `RESV_NAME_ID` (NUMBER) – Number which indicates which guest this posting belongs to. This is an internal representation of a guest.

## Synonyms
- opera (weight 4.789999999999991)