# OPERA.INFO_FOLIO_TRACKER_HDR

## Columns
- `FOLIO_NO` (NUMBER) **NOT NULL** – Internal Unique Folio Number given to each Folio Window.
- `FOLIO_VIEW` (NUMBER) – Folio Window Number.
- `BILL_NUMBER` (NUMBER) – not in use.
- `RESV_NAME_ID` (NUMBER) – Reservation Name ID.
- `CASHIER_ID` (NUMBER) **NOT NULL** – Cashier ID.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the operation.
- `TOTAL_AMOUNT` (NUMBER) **NOT NULL** – Total Amount of the Information Folio.
- `TOTAL_TAX_AMOUNT` (NUMBER) **NOT NULL** – Total Tax Amount.
- `SIGNATURE_HASH` (VARCHAR2) – Signature Hash generated while the Folio is Previewed.
- `SIGNATURE_KEY_VERSION` (VARCHAR2) – Signature Key Version of the signature.
- `LAST_SIGNATURE_HASH` (VARCHAR2) – Last Signature Hash when applicable.
- `LAST_SIGNATURE_KEY_VERSION` (VARCHAR2) – Last Signature Key Version when applicable.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `NO_OF_CHARGES` (NUMBER) – Number of Revenue Charges on this Folio.
- `DOCUMENT_TYPE` (VARCHAR2) – Indicates the document type of the folio e.g. INFORMATION INVOICE, PRO-FORMA FOLIO
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `DOCUMENT_NUMBER` (VARCHAR2) **NOT NULL** – OPERA generated Sequence Number.
- `INFO_FOLIO_HDR_SEQ_NO` (NUMBER) **NOT NULL** – Oracle Sequence to Uuniquely identify this row.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)