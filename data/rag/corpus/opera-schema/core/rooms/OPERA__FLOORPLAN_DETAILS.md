# OPERA.FLOORPLAN_DETAILS

## Columns
- `FLOOR_ID` (NUMBER) **NOT NULL** – Unique Floor ID, references FLOORPLAN_HEADER.
- `LAYER_ID` (NUMBER) **NOT NULL** – Shape layer ID.
- `ROOM` (VARCHAR2) – Room number.
- `SHAPE_TYPE` (VARCHAR2) **NOT NULL** – Type of the shape.
- `SHAPE` (VARCHAR2) **NOT NULL** – XML Data representing the shape.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FLOORPLAN_DETAILS.FLOOR_ID **constraint** OPERA.FLOORPLAN_HEADER.FLOOR_ID (confidence 0.9)