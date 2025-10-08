# OPERA.ITEM$PACKAGES

## Columns
- `ITEM_PROD_ID` (NUMBER) **NOT NULL** – Unqiue ID from ITEM_PACKAGES_SEQNO
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `PRODUCT` (VARCHAR2) **NOT NULL** – Package Code.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID from GEM$ITEM table.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record.
- `QUANTITY` (NUMBER) **NOT NULL** – Item Quantity attached to the package.

## Synonyms
- opera (weight 4.789999999999991)