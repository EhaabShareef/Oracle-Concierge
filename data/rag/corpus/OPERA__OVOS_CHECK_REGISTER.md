# OPERA.OVOS_CHECK_REGISTER

## Columns
- `ACCOUNT_ID` (NUMBER) **NOT NULL** – Bank Account ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to.
- `BATCH_ID` (NUMBER) **NOT NULL** – Indicates for which Batch Commission is processed.
- `CHECK_AMT` (NUMBER) – Indicates Check Amount as Owners payment.
- `CHECK_DATE` (DATE) – Indicates Check issue Date.
- `CHECK_NO` (NUMBER) – Indicates Check No.
- `CHK_CURRENCY` (VARCHAR2) – Indicates Check issued in which Currency.
- `EXCHANGE_RATE` (NUMBER) – Check issued Currency Exchange Rate.
- `STATUS` (VARCHAR2) – Check Status to show [V] Void, [P] Pending, etc.
- `CLEARED_YN` (VARCHAR2) – Check Cleared Y/N.
- `PAYMENT_ID` (NUMBER) **NOT NULL** – Payment ID.
- `ACCOUNT_CODE` (NUMBER) – Owners account code.
- `ACTION_DATE` (DATE) – Date when check became reconciled or unpresented.
- `TRX_NO` (NUMBER) – Internal Number to represent the transaction number.
- `REF_PAYMENT_ID` (NUMBER) – Previous Payment ID. (Reprint)
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `EFT_FILE_NAME` (VARCHAR2) – Name of the EFT file and path.
- `PAYMENT_METHOD` (VARCHAR2) – Payment Method of Bank Account at the time the Payment Batch was generated. Values are EFT or NULL.

## Synonyms
- opera (weight 4.789999999999991)