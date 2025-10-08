# OPERA.GEM$ITEM_VENDOR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `NAME_ID` (NUMBER) **NOT NULL** – Vendor ID
- `PRIORITY` (NUMBER) – Vendor Priority
- `LEAD_TIME` (VARCHAR2) – Lead Time for ordering
- `PURCHASE_PRICE` (NUMBER) – Purchase Price
- `RENTAL_PRICE` (NUMBER) – Rental Price
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM_VENDOR.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_VENDOR.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_VENDOR.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)