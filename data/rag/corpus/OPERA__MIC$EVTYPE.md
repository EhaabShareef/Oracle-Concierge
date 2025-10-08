# OPERA.MIC$EVTYPE

## Columns
- `MIC_ID` (NUMBER) **NOT NULL** – Menu Item Class ID
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Event Type
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MIC$EVTYPE.MIC_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)