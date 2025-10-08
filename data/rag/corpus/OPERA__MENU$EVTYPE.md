# OPERA.MENU$EVTYPE

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Event Type
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MENU$EVTYPE.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)