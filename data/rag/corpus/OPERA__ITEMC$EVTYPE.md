# OPERA.ITEMC$EVTYPE

## Columns
- `ITEMCLASS_ID` (NUMBER) **NOT NULL** – Catering Item Class ID.
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Catering Event Type.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ITEMC$EVTYPE.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)