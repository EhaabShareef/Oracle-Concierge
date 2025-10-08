# OPERA.GEM$MENUITEM_VENDOR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MIT_ID` (NUMBER) **NOT NULL** – Menu Item ID
- `NAME_ID` (NUMBER) **NOT NULL** – Vendor ID
- `PRIORITY` (NUMBER) – Vendor Ordering Priority
- `LEAD_TIME` (VARCHAR2) – Lead Time for Ordering
- `PURCHASE_PRICE` (NUMBER) – Purchase Price
- `RENTAL_PRICE` (NUMBER) – Rental Price
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENUITEM_VENDOR.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEM_VENDOR.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.GEM$MENUITEM_VENDOR.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)