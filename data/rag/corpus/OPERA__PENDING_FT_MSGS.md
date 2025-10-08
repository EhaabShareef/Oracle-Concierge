# OPERA.PENDING_FT_MSGS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `MESSAGE_ID` (NUMBER) **NOT NULL** – Unique Message ID for this record.
- `TRX_NO` (NUMBER) **NOT NULL** – Transaction No. from financial_transactions.
- `APPROVAL_STATUS` (VARCHAR2) – Approval status from gaming system.
- `APPROVAL_CODE` (VARCHAR2) – Approval code from gaming system.
- `MESSAGE_TEXT` (VARCHAR2) – Reason for message being failed by gaming system.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)