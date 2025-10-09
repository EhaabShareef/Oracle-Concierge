# OPERA.AMANDA_INFO

## Columns
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Part of primary key (foreign key to table RESERVATION_NAME).
- `RESORT` (VARCHAR2) **NOT NULL** – Part of primary key (foreign key to table RESERVATION_NAME).
- `CONFIRMATION_NO` (VARCHAR2) – Opera confirmation number of the reservation.
- `TRAVEL_FILE_NUMBER` (VARCHAR2) – Travel file number.
- `CUSTOMER_CODE` (VARCHAR2) – Customer code.
- `CUSTOMER_NAME` (VARCHAR2) – Customer name.
- `SALES_TYPE` (VARCHAR2) – Sales type.
- `REMARK` (VARCHAR2) – Remark.
- `SALES_CHANNEL` (VARCHAR2) – Sales channel.
- `PRODUCT_CODE` (VARCHAR2) – Product code.
- `AGENT` (VARCHAR2) – Agent identification.
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `AMADEUS_OFFICE_CODE` (VARCHAR2) **NOT NULL** – Amadeus Office Code. Part of primary key (foreign key to table AMANDA_OFFICE_CODES).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AMANDA_INFO.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.AMANDA_INFO.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.AMANDA_INFO.AMADEUS_OFFICE_CODE **constraint** OPERA.AMANDA_OFFICE_CODES.AMADEUS_OFFICE_CODE (confidence 0.9)