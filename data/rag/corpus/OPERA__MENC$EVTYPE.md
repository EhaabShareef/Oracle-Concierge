# OPERA.MENC$EVTYPE

## Columns
- `MENC_ID` (NUMBER) **NOT NULL** – Menu Class ID
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Event Type
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MENC$EVTYPE.MENC_ID **constraint** OPERA.GEM$MENU_CLASS.MENC_ID (confidence 0.9)