# OPERA.ROOM$COMBO

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COMBO_ROOM` (VARCHAR2) **NOT NULL** – Master Room Code
- `COMBO_ELEMENT` (VARCHAR2) **NOT NULL** – Combo Element Room Code
- `PERCENT_UTILIZED` (NUMBER) – Revenue is split among the combo elements based on this percentage.
- `AREA_UTILIZED` (NUMBER) – Total area of the space utilized as part of a combo room. Not used for revenue calculation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM$COMBO.COMBO_ELEMENT **constraint** OPERA.ROOM.ROOM (confidence 0.9)
- OPERA.ROOM$COMBO.COMBO_ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)
- OPERA.ROOM$COMBO.RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)