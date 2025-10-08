# OPERA.GEM$ITEMA_TRANSLATION

## Columns
- `ITMA_ID` (NUMBER) **NOT NULL** – Item Attribute ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – The NAME field from GEM$ITEM_ATTRIBUTES
- `TEXT` (VARCHAR2) – Translation
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMA_TRANSLATION.ITMA_ID **constraint** OPERA.GEM$ITEM_ATTRIBUTES.ITMA_ID (confidence 0.9)