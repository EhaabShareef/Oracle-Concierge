# OPERA.MIT$EVTYPE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MIT_ID` (NUMBER) **NOT NULL** – Menu Item ID
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Event Type

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MIT$EVTYPE.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.MIT$EVTYPE.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)