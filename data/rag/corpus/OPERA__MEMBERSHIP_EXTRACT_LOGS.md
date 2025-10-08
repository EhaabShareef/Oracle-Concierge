# OPERA.MEMBERSHIP_EXTRACT_LOGS

## Columns
- `EXTRACT_LOG_ID` (NUMBER) **NOT NULL** – Primary key.
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Internal ID. Foreign key to memberships.
- `NAME_ID` (NUMBER) **NOT NULL** – Internal ID. Foreign key to name table.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL** – Membership number.
- `EXTRACTED_DATE` (DATE) – Date the extract was run.
- `EXTRACT_BATCH_ID` (NUMBER) – Internal batch id.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that modified the record.
- `FULFILLMENT_DELIVERY_FLAG` (VARCHAR2) – Indicates if the guest package was delivered.
- `TSC_REPORT_ID` (NUMBER) – Report ID of the tier management process.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `EXTRACT_CODE` (VARCHAR2) – Internal code. Indicates the extraction type (upgrade, downgrade, etc).

## Synonyms
- opera (weight 4.789999999999991)