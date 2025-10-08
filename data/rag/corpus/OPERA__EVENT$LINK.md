# OPERA.EVENT$LINK

## Columns
- `LINK_ID` (NUMBER) **NOT NULL** – Not used
- `EVENT_ID` (NUMBER) **NOT NULL** – Not used
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$LINK.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)