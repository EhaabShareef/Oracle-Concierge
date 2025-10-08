# OPERA.SC$PKG_MENU

## Columns
- `PKG_EV_LINK` (NUMBER) **NOT NULL** – Package Event ID
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `NAME` (VARCHAR2) – Menu Name
- `QUANTITY` (NUMBER) – Menu Quantity
- `ORDER_BY` (NUMBER) – Display Order
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_MENU.PKG_EV_LINK **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)