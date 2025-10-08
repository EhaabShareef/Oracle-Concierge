# OPERA.E_INV_LIABLE_TRACKER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TRX_NO` (NUMBER) **NOT NULL** – Transaction Number.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reference to the guest ID this posting belongs to. This is an internal representation of a guest.
- `FOLIO_VIEW` (NUMBER) **NOT NULL** – Folio Window number of the transaction.
- `NAME_ID` (NUMBER) **NOT NULL** – Reference to the Profile ID.
- `PAYEE_NAME_ID` (NUMBER) **NOT NULL** – Reference to the Payee Profile ID.
- `TAX1_NO` (VARCHAR2) **NOT NULL** – Profile Tax Number, usually issued by a government agency. Added for Turkey country requirement.
- `TAX2_NO` (VARCHAR2) – Usually name of the office / location. Added for Turkey country requirement.
- `E_INVOICE_LIABLE_YN` (VARCHAR2) – Indicates if the payee profile ID is E_INVOICE liable.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `TRX_DATE` (DATE) **NOT NULL** – Date of the transaction.
- `TOTAL_ATTEMPTS` (NUMBER) – Total number of attempts made in an attempt to identify the E_INVOICE liable flag.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)