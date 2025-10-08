# OPERA.RESORT$SPACE_INFO

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Primary Key
- `SPACE_AMOUNT` (NUMBER) – Number of Function Spaces at Property of this Type
- `SPACE_TYPE` (VARCHAR2) **NOT NULL** – Function Space Type
- `MAX_OCCUPANCY` (NUMBER) – Maximum Occupancy allowed
- `AREA_M` (NUMBER) – Area in sqm
- `AREA_F` (NUMBER) – Area in sqft
- `HEIGHTMAX_M` (NUMBER) – Max Height in m
- `HEIGHTMAX_F` (NUMBER) – Max Height in ft
- `INSERT_DATE` (DATE)
- `INSERT_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `SPACE_INFO_ID` (NUMBER) **NOT NULL** – Unique ID (PK)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT$SPACE_INFO.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.RESORT$SPACE_SETUP.SPACE_INFO_ID **constraint** OPERA.RESORT$SPACE_INFO.SPACE_INFO_ID (confidence 0.9)