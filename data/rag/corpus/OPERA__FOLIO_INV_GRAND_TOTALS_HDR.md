# OPERA.FOLIO_INV_GRAND_TOTALS_HDR

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `INV_GRAND_TOTALS_HDR_ID` (NUMBER) **NOT NULL** – Oracle sequence to uniquely identify this row.
- `TOTAL_TYPE` (VARCHAR2) **NOT NULL** – Type of the total record: [D]aily / [Y]early / [M]onthly / [P]erpetual.
- `TOTAL_NAME` (VARCHAR2) **NOT NULL** – Unique name to identify this row.
- `TOTAL_AMOUNT` (NUMBER) – Total Amount of all the invoices for the day / month / year / perpetual.
- `CLOSING_TIMESTAMP` (DATE) – Closing Timestamp applied during EOD.
- `CLOSING_PERPETUAL_AMOUNT` (NUMBER) – Total closing perpetual amount.
- `CLOSING_BUSINESS_DATE` (DATE) – Business Date on which this row was closed.
- `SIGNATURE_HASH` (VARCHAR2) – Signature Hash generated while the grand total row is being closed.
- `SIGNATURE_KEY_VERSION` (VARCHAR2) – Signature Key Version of the signature.
- `LAST_SIGNATURE_HASH` (VARCHAR2) – Last Signature Hash when applicable.
- `LAST_SIGNATURE_KEY_VERSION` (VARCHAR2) – Last Signature Key Version when applicable.
- `MONTHLY_RUNNING_TOTAL` (NUMBER) – Monthly Running Total to help the daily report.
- `YEARLY_RUNNING_TOTAL` (NUMBER) – Yearly Running Total to help the daily report.
- `PERPETUAL_RUNNING_TOTAL` (NUMBER) – Perpetual Running Total to help the daily report.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `REAL_PERPETUAL_RUNNING_TOTAL` (NUMBER) – Real perpetual running total amount.
- `CLOSING_REAL_PERPETUAL_AMOUNT` (NUMBER) – Total closing real perpetual amount.

## Synonyms
- opera (weight 4.789999999999991)