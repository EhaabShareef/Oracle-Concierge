# OPERA.GEM$ITEM_DAILY_INVENTORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID from GEM$ITEM table.
- `INVENTORY_DATE` (DATE) **NOT NULL** – Date of Inventory tracked.
- `QUANTITY` (NUMBER) **NOT NULL** – Item Quantity available for this date.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM_DAILY_INVENTORY.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_DAILY_INVENTORY.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)