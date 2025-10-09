# OPERA.OWS_POINT_OF_SALES

> Stores point of sale configuration for google interface.

## Columns
- `POINT_OF_SALE_ID` (NUMBER) **NOT NULL** – ID this the primary key to identify point sale of url
- `POINT_OF_SALE_NAME` (VARCHAR2) **NOT NULL** – name of the point_of_sales
- `POINT_OF_SALE_URL` (VARCHAR2) – country supported by point of sale
- `RESORT` (VARCHAR2) **NOT NULL** – Opera property code
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel code
- `INSERT_USER` (NUMBER) **NOT NULL** – user inserting the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `DISPLAY_SEQ` (NUMBER) – Display order
- `INACTIVE_DATE` (DATE) – Inactive Date

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OWS_POINT_OF_SALES_DETAIL.POINT_OF_SALE_ID **constraint** OPERA.OWS_POINT_OF_SALES.POINT_OF_SALE_ID (confidence 0.9)