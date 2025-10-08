# OPERA.GEM$MENU_TRANSLATION

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `TEXT` (VARCHAR2) – Translation
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `FIELD` (VARCHAR2) **NOT NULL** – Field DESCRIPTION,  NAME, RESTRICTION from GEM$MENU table
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU_TRANSLATION.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)