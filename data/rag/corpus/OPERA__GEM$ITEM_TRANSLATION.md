# OPERA.GEM$ITEM_TRANSLATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – Field Description and NAME from GEM$ITEM table
- `TEXT` (VARCHAR2) – Translation

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM_TRANSLATION.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_TRANSLATION.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)