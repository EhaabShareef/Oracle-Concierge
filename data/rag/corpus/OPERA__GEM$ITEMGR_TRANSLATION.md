# OPERA.GEM$ITEMGR_TRANSLATION

## Columns
- `ITMG_RATE_ID` (NUMBER) **NOT NULL** – Item Group Rate ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – FIELD from GEM$ITEMGROUP_RATES table
- `TEXT` (VARCHAR2) – Translation
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMGR_TRANSLATION.ITMG_RATE_ID **constraint** OPERA.GEM$ITEMGROUP_RATES.ITMG_RATE_ID (confidence 0.9)