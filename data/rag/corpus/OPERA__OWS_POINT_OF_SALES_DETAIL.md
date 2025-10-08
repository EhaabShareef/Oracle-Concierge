# OPERA.OWS_POINT_OF_SALES_DETAIL

> Stores point of sale configuration details for google interface.

## Columns
- `POINT_OF_SALE_ID` (NUMBER) **NOT NULL** – ID this the foreign key to identify point sale of url
- `LANGUAGE` (VARCHAR2) **NOT NULL** – language supported by point of sale
- `COUNTRY` (VARCHAR2) **NOT NULL**
- `CURRENCY` (VARCHAR2) **NOT NULL** – currency supported by point of sale
- `INSERT_USER` (NUMBER) **NOT NULL** – user inserting the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `STATUS` (VARCHAR2) – Status which indicates match
- `INACTIVE_DATE` (DATE) – Inactive Date
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OWS_POINT_OF_SALES_DETAIL.POINT_OF_SALE_ID **constraint** OPERA.OWS_POINT_OF_SALES.POINT_OF_SALE_ID (confidence 0.9)