# OPERA.RESV_PRODUCTS_TICKETS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESERVATION_PRODUCT_ID` (NUMBER) – Reservation Produce ID that is linked to the RESERVATION_PRODUCT_ID in RESERVATION_PRODUCTS table.
- `PRODUCT_ID` (VARCHAR2) **NOT NULL** – Package Code.
- `DESCRIPTION` (VARCHAR2) – Package Description.
- `RATE_CODE` (VARCHAR2) – Package rate code.
- `QUANTITY` (NUMBER) – Package Quantity.
- `PRICE` (NUMBER) – Package Price.
- `CONSUMPTION_DATE` (DATE) – Package consumption date.
- `POSTING_RHYTHM` (VARCHAR2) – Indicates the posting rhythm: posted daily, once during the stay, etc.
- `TICKET_NUMBER` (VARCHAR2) – The Ticket Number issued for this Package.
- `ISSUE_DATE` (DATE) – The Ticket issued date.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `REFERENCE` (VARCHAR2) – Fee text field for reference information.
- `TICKET_ID` (NUMBER) **NOT NULL** – Internal ticket id.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation name ID that is linked to the RESV_NAME_ID in RESERVATION_PRODUCTS table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_PRODUCTS_TICKETS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESV_PRODUCTS_TICKETS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)