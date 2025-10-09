# OPERA.ITEM$EVTYPE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this resource item belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Resource Item ID.
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Catering Event Type.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ITEM$EVTYPE.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.ITEM$EVTYPE.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)