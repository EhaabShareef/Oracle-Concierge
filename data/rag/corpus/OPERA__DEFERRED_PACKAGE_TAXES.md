# OPERA.DEFERRED_PACKAGE_TAXES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `RESV_NAME_ID` (NUMBER) – Actual reservation the tax is on
- `FROM_RESV_ID` (NUMBER) – from reservation name id
- `BILL_PAYMENT_TRX_NO` (NUMBER) – reference to the bill in folio tax
- `FOLIO_VIEW` (NUMBER) – window number/ folio_view
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `TRX_NO_AGAINST_PACKAGE` (NUMBER) – Transaction Number to identify and link package postings related to one day
- `PARENT_TRX_NO` (NUMBER) – Transaction Number of the package credit transaction. (e.g. BRKFST)

## Synonyms
- opera (weight 4.789999999999991)