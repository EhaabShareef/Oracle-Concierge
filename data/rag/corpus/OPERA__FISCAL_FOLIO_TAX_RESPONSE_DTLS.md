# OPERA.FISCAL_FOLIO_TAX_RESPONSE_DTLS

## Columns
- `SEQ_NO` (NUMBER) **NOT NULL** – Sequence number used to link back to the fiscal_folio_tax record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `RESPONSE_TYPE` (VARCHAR2) **NOT NULL** – Type of the response, possible values: ERROR,  WARNING, RESPONSE.
- `RESPONSE_NAME` (VARCHAR2) **NOT NULL** – Name of the response element.
- `RESPONSE_VALUE` (VARCHAR2) – Value of the response element.
- `PRINT_ON_FOLIO_HEADER_YN` (VARCHAR2) – Detail information will be printed on the Folio header section.
- `PRINT_ON_FOLIO_FOOTER_YN` (VARCHAR2) – Detail information will be printed on the Folio footer section.
- `RESPONSE_SEQ_NO` (NUMBER) – Line number of the response from vendor.
- `IMAGE` (BLOB) – Base64 string converted to Image, e.g. QR Code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `EXTENDED_RESPONSE_VALUE` (CLOB) – To store the response value as CLOB
- `PARTNER_CODE` (VARCHAR2) – Fiscal Partner Code from fiscal_partners table.
- `RESPONSE_ATTEMPT_NO` (NUMBER) – Stores the number of fiscal response attempts made for the folio$_tax.seq_no assigned to this record.

## Synonyms
- opera (weight 4.789999999999991)