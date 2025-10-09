# OPERA.TLPBLOCK

## Columns
- `GROUPID` (VARCHAR2) **NOT NULL** – Unique Group ID
- `HOTELCODE` (VARCHAR2) **NOT NULL** – Unique Hotel ID
- `BLOCK` (NUMBER) – Number of rooms blocked for this room type
- `SGLOCC` (NUMBER) – % of single occupancy for this Room Type / Date
- `DBLOCC` (NUMBER) – % of double occupancy for this Room Type / Date
- `TPLOCC` (NUMBER) – % of triple occupancy for this Room Type / Date
- `QUADOCC` (NUMBER) – % of quad occupancy for this Room Type / Date
- `EXTRAOCC` (NUMBER) – % of rooms with more than four occupants for this Room Type / Date
- `RMTYPECODE` (VARCHAR2) **NOT NULL** – Room Type ID within the Hotel
- `BLOCKDATE` (DATE) **NOT NULL** – Date for which these rooms are blocked
- `WORKSTATID` (VARCHAR2) **NOT NULL** – Unqiue Workstation ID
- `FORECAST` (NUMBER) – Number of rooms of this room type the group is actually expected to use

## Synonyms
- opera (weight 4.789999999999991)