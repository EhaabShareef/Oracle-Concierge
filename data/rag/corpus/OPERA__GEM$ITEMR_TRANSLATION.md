# OPERA.GEM$ITEMR_TRANSLATION

## Columns
- `ITEMRATE_ID` (NUMBER) **NOT NULL** – Item Rate ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – Field from GEM$ITEM_RATE table
- `TEXT` (VARCHAR2) – Translation

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMR_TRANSLATION.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)