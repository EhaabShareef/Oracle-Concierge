# OPERA.OWS_SIGNED_DOCS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The Property that the document belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID to which the document belongs to
- `TYPE` (VARCHAR2) **NOT NULL** – Type of the record,  can be  REG_CARD for registration card or  CHECKOUT_BILL for  bill at checkout
- `FOLIO_VIEW` (NUMBER) – Indicate the folio window number of the document,  0  if the document does not represent  a window.
- `FILE_TYPE` (VARCHAR2) – Type of the file default is PDF
- `FILE_DATA` (BLOB) – OWS Signed Document
- `UPDATE_USER` (NUMBER) – Last update user ID
- `UPDATE_DATE` (DATE) – Last update date
- `INSERT_USER` (NUMBER) – insert user ID
- `INSERT_DATE` (DATE) – insert date
- `INACTIVE_DATE` (DATE) – Indicate if the record is active.

## Synonyms
- opera (weight 4.789999999999991)