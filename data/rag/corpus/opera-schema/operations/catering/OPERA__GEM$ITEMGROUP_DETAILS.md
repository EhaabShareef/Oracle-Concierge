# OPERA.GEM$ITEMGROUP_DETAILS

## Columns
- `ITEMGROUP_ID` (NUMBER) **NOT NULL** – Item Group ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `QUANTITY` (NUMBER) – Default quantity of the item.
- `ORDER_BY` (NUMBER) – Sorting Order
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ITMA_ID` (NUMBER) – Item attribute ID defined in GEM$ITEM_ATTRIBUTES table.
- `ITEMRATE_ID` (NUMBER) – Item rate ID defined in GEM$ITEM_RATE table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMGROUP_DETAILS.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITMA_ID **constraint** OPERA.GEM$ITEM_ATTRIBUTES.ITMA_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)