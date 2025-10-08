# OPERA.GEM$ITEM_ATTRIBUTES

## Columns
- `ITMA_ID` (NUMBER) **NOT NULL** – ITMA_SEQNO
- `SETUP_TIME` (NUMBER) – Setup Time in Minutes
- `SETDOWN_TIME` (NUMBER) – SetDown Time in Minutes
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `DEFAULT_YN` (VARCHAR2) – Defines the default attribute when booking an item.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `NAME` (VARCHAR2) – Item Attribute Name
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `INSERT_DATE` (DATE) – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMGROUP_DETAILS.ITMA_ID **constraint** OPERA.GEM$ITEM_ATTRIBUTES.ITMA_ID (confidence 0.9)
- OPERA.GEM$ITEMA_TRANSLATION.ITMA_ID **constraint** OPERA.GEM$ITEM_ATTRIBUTES.ITMA_ID (confidence 0.9)
- OPERA.GEM$ITEM_ATTRIBUTES.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_ATTRIBUTES.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)