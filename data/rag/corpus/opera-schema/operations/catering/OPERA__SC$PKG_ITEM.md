# OPERA.SC$PKG_ITEM

## Columns
- `PKG_EV_LINK` (NUMBER) **NOT NULL** – Package Event ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID.
- `NAME` (VARCHAR2) – Item Description.
- `QUANTITY` (NUMBER) – Item Quantity.
- `ORDER_BY` (NUMBER) – Display Order.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `ITMA_ID` (NUMBER) – Item Attribute ID
- `ITEMRATE_ID` (NUMBER) – Rate ID for this resource.
- `PRICE` (NUMBER) – Price defined for a CUSTOM rate code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_ITEM.PKG_EV_LINK **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)