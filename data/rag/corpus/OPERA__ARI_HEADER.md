# OPERA.ARI_HEADER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `INVOICE_NO` (NUMBER) – Invoice number.
- `INVOICE_DATE` (DATE) – Invoice Date.
- `ARR_DATE` (DATE) – Arrival date of the guest.
- `DEP_DATE` (DATE) – Departure date of the guest.
- `ORIG_INVOICE_NO` (NUMBER) – Original Invoice number.
- `VOUCHER_NO` (NUMBER) – Voucher No.
- `FOLIO_NO` (NUMBER) – Folio No.
- `NAME_ID` (NUMBER) – Internal number to represent the Profile.
- `ACCOUNT_CODE` (NUMBER) – Internal number to represent the AR Account.
- `CURRENCY` (VARCHAR2) – Default currency for statements.
- `EXCHANGE_RATE` (NUMBER) – Exchange rate of the invoice currency.
- `DUE_DATE` (DATE) – Invoice due date.
- `PRINT_FLG` (VARCHAR2) – Print only Y/N.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ARIH_ID` (NUMBER) **NOT NULL** – Unique identifier for the header record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ARI_DETAIL.ARIH_ID **constraint** OPERA.ARI_HEADER.ARIH_ID (confidence 0.9)