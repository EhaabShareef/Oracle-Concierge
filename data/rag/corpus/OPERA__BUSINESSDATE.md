# OPERA.BUSINESSDATE

## Columns
- `WEATHER` (VARCHAR2) – Weather.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BUSINESS_DATE` (DATE) **NOT NULL** – The business date at a given property.
- `STATE` (VARCHAR2) **NOT NULL** – A status of the business date ( OPEN, CLOSED etc.)
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `MANDATORY_PROCS_PROGRESS` (VARCHAR2) – Progress status or Night Audit.
- `NA_TRAN_ACTION_ID` (NUMBER) – Action ID of Night Audit.
- `LEDGERS_BALANCED_YN` (VARCHAR2) – Populated during the night audit; set to Y if all ledgers are balanced.
- `LEDGERS_FIXED_DATE` (DATE) – Last date an attempt to fix an imbalance for this business date has been made.
- `QRUSH_SMS_SENT_ON` (DATE) – Last Date when QRUSH SMS Text message was sent.
- `QRUSH_SMS_SENT_BY` (VARCHAR2) – Last user that sent a QRUSH SMS Text message.
- `PMS_ACTIVE_YN` (VARCHAR2) – Indicate if PMS was active on that date or not.
- `CI_CHECKS_RECONCILIATION_FLAG` (VARCHAR2) – Stores the state of the CI Reconciliation process. Possible values: SUCCESS / FAILED / OVERRIDE.
- `LEDGERS_FIXED_YN` (VARCHAR2) – Initially populated during the night audit; Y if all ledgers are in balance. The Imbalance Analysis form may also update this column after an attempt to fix an imbalance has been made.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESSDATE.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)