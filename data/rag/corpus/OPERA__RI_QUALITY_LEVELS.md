# OPERA.RI_QUALITY_LEVELS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RI_QUALITY_LEVEL_SEQ` (NUMBER) **NOT NULL** – Internal Seq No.
- `RI_QUALITY_LEVEL_DESCRIPTION` (VARCHAR2) **NOT NULL** – Room Inspection Quality Level Description
- `RI_QUALITY_LEVEL_POINTS` (NUMBER) **NOT NULL** – Points associated with a Quality Level

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.RI_QUALITY_LEVELS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RI_QUALITY_LEVEL **constraint** OPERA.RI_QUALITY_LEVELS.RI_QUALITY_LEVEL_SEQ (confidence 0.9)