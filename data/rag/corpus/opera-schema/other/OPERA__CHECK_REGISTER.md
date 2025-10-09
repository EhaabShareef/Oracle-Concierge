# OPERA.CHECK_REGISTER

## Columns
- `ACCOUNT_ID` (NUMBER) **NOT NULL** – Bank Account Id
- `BATCH_ID` (NUMBER) **NOT NULL** – Indicates for which Batch Commission is processed
- `CHECK_AMT` (NUMBER) – Indicates Check Amount as Commission
- `CHECK_DATE` (DATE) – Indicates Check issue Date
- `CHECK_NO` (NUMBER) – Indicates Check No
- `CHK_CURRENCY` (VARCHAR2) – Indicates Check issued in which Currency
- `EXCHANGE_RATE` (NUMBER) – Check issued Currency Exhcange Rate
- `STATUS` (VARCHAR2) – Check Staus to show 'V-Void', P-pending' ... etc.
- `CLEARED_YN` (VARCHAR2) – Check Cleared   Y/N
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `TA_PAYMENT_ID` (NUMBER) – Payment Id
- `TRAVEL_AGENT_ID` (NUMBER) – Travel Agent/Source  ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `VAT_AMT` (NUMBER) – Tax Amount on Commission
- `MICR_NO` (NUMBER) – Check number
- `VAT_PERCNT` (NUMBER) – Percentage of Tax on Commission
- `TOTAL_CHECK_AMT` (NUMBER) – Total Check Amount is commission + Tax amounts
- `POSITIVE_PAY_STATUS` (VARCHAR2) – Indicate status of record for Positive Pay Export.
- `POSITIVE_PAY_DATE` (DATE) – Date when current record has been exported for Positive Pay Check.
- `FAILED_YN` (VARCHAR2) – Indicate if this check has been voided/discarded.
- `GUID` (RAW) – Unique Row Identifier.
- `EFT_FILE_NAME` (VARCHAR2) – Name of the EFT file path
- `ACTION_DATE` (DATE) – Date when check became reconciled or unpresented.
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `FC_TOTAL_CHECK_AMT` (NUMBER) – Indiacates commission + Tax amounts  in Foreign Currency

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CHECK_REGISTER.TA_PAYMENT_ID **constraint** OPERA.COMMISSION_PAYMENTS.PAYMENT_ID (confidence 0.9)
- OPERA.CHECK_REGISTER.TRAVEL_AGENT_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)