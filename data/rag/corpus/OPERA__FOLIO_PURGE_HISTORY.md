# OPERA.FOLIO_PURGE_HISTORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `PURGE_DATE` (DATE) **NOT NULL** – Date this folio was purge into history
- `FOLIO_NO` (NUMBER) – Folio Number
- `BILL_NO` (NUMBER) – Bill Number
- `INVOICE_NO` (NUMBER) – Invoice Number
- `RESV_NAME_ID` (NUMBER) – Reservation ID
- `ROOM` (VARCHAR2) – Room Number
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID of Guest
- `LAST_NAME` (VARCHAR2) – Guest Last Name
- `FIRST_NAME` (VARCHAR2) – Guest First Name
- `WINDOW` (NUMBER) – Window view of folio
- `DEBIT_AMT` (NUMBER) – Total amount of folio/bill
- `ARRIVAL` (DATE) **NOT NULL** – Arrival date of reservation
- `DEPARTURE` (DATE) **NOT NULL** – Departure date of reservation
- `FOLIO_PDF_NAME` (VARCHAR2) **NOT NULL** – Location of Folio PDF
- `PAYEE_NAME` (VARCHAR2) – Name of the guest paying the bill.
- `TRAVEL_AGENT_ID` (NUMBER) – The name_id of the travel agent profile attached to this reservation.
- `SOURCE_ID` (NUMBER) – The name_id of the source profile attached to this reservation.
- `COMPANY_ID` (NUMBER) – The name_id of the company profile attached to this reservation.
- `ACTION_NAME` (VARCHAR2) – Indicates Opera to Opera Migration Action.
- `FOLIO_ATTACHMENT_LINK_ID` (NUMBER) – Links to LINKED_ATTACHMENTS view.
- `FOLIO_ATTACHMENT_STATUS` (NUMBER) – Status of folio attachment.
- `ADDRESSEE_NAME_ID` (NUMBER) – Internal Name ID for the Addressee used for the Addressee Functionality.
- `PROPERTY_BILL_PREFIX` (VARCHAR2) – Stores the unique prefix value for a bill number specific to the property.
- `RECORD_TYPE` (VARCHAR2) – H for manually entered guest history record, R for a normally created reservation

## Synonyms
- opera (weight 4.789999999999991)