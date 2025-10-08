# OPERA.PLANT_ITEM_TYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TYPE_CODE` (VARCHAR2) **NOT NULL** – Type code( makes the PK along with resort)
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Plant item type description

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PLANT_ITEMS.RESORT **constraint** OPERA.PLANT_ITEM_TYPES.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS.TYPE_CODE **constraint** OPERA.PLANT_ITEM_TYPES.TYPE_CODE (confidence 0.9)