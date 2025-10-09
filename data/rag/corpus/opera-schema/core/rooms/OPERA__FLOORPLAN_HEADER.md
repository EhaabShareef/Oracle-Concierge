# OPERA.FLOORPLAN_HEADER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `FLOOR_ID` (NUMBER) **NOT NULL** – Unique floor ID (Primary key).
- `DESCRIPTION` (VARCHAR2) – Floor Description.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FLOORPLAN_DETAILS.FLOOR_ID **constraint** OPERA.FLOORPLAN_HEADER.FLOOR_ID (confidence 0.9)