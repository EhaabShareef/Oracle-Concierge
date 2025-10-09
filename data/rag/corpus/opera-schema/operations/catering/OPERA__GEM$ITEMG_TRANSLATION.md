# OPERA.GEM$ITEMG_TRANSLATION

## Columns
- `ITEMGROUP_ID` (NUMBER) **NOT NULL** – Item Group ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – Field from GEM$ITEMGROUP table
- `TEXT` (VARCHAR2) – Translation
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMG_TRANSLATION.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)