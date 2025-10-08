# OPERA.ALLOTMENT$PRODUCTS

## Columns
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID for Allotment.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ALLOTMENT_PRODUCT_ID` (NUMBER) **NOT NULL** – System Generated number that uniquely identifies a record in this table.
- `PRODUCT_ID` (VARCHAR2) **NOT NULL** – Product ID that is attached to the business block.
- `QUANTITY` (NUMBER) – Quantity.
- `BEGIN_DATE` (DATE) – Date since when this product is effectively attached to this business block.
- `END_DATE` (DATE) – Date till when this product is effectively attached to this business block.
- `ACTION_ID` (NUMBER) – System generated number that identifies that last transaction that affected this record.
- `DML_SEQ_NO` (NUMBER) – Unique Identifier used internally by the system to identify the order in which records are affected in different tables within a single transaction.
- `RATE_CODE` (VARCHAR2) – Rate code attached to this business block.
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `PRODUCT_SOURCE` (VARCHAR2) – Indicate the source of a product, if it is attached to the Rate header / Rate.
- `QTY_EXCLUDED` (NUMBER) – Quantity of the product that is excluded.
- `PRODUCT_GROUP` (VARCHAR2) – The product group this product belongs to.
- `OFFSET_TYPE` (VARCHAR2) **NOT NULL** – Identifies the detail record for Offset Type internal values.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$PRODUCTS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$PRODUCTS.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$PRODUCTS.PRODUCT_ID **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)