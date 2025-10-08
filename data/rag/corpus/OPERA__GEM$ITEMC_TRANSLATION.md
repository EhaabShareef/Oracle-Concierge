# OPERA.GEM$ITEMC_TRANSLATION

## Columns
- `ITEMCLASS_ID` (NUMBER) **NOT NULL** – Item Class ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – Field DESCRIPTION from GEM$ITEMCLASS table
- `TEXT` (VARCHAR2) – Translation
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMC_TRANSLATION.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)