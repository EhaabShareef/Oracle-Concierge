# OPERA.DUPLICATE_FOLIO_TRACKER

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DUP_FOLIO_SEQ_NO` (NUMBER) **NOT NULL** – Internal ID to uniquely identify the row.
- `DOCUMENT_NUMBER` (VARCHAR2) **NOT NULL** – OPERA generated sequence number.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the reprint operation.
- `FOLIO_TYPE` (VARCHAR2) – Folio Type of the Invoice / Folio.
- `BILL_NO` (NUMBER) **NOT NULL** – OPERA Bill Number.
- `ORG_FOLIO_TAX_SEQ_NO` (NUMBER) – Sequence Number of the Folio Tax Row.
- `SIGNATURE_HASH` (VARCHAR2) – Signature Hash generated when reprint is performed.
- `SIGNATURE_KEY_VERSION` (VARCHAR2) – Signature Key Version of the signature.
- `LAST_SIGNATURE_HASH` (VARCHAR2) – Last Signature when applicable.
- `LAST_SIGNATURE_KEY_VERSION` (VARCHAR2) – Last Signature Key Version when applicable.
- `REPRINT_COUNT` (NUMBER) **NOT NULL** – Reprint Counter.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `CASHIER_ID` (NUMBER) – Cashier ID performing the reprint.

## Synonyms
- opera (weight 4.789999999999991)