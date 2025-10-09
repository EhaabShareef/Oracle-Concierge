# OPERA.TLPRATE

## Columns
- `RMTYPECODE` (VARCHAR2) **NOT NULL** – Unqiue Room Type ID
- `DBLRTE` (NUMBER) – Double Occupancy Rate for this room type and date
- `TPLRTE` (NUMBER) – Triple Occupancy Rate for this room type and date
- `QUADRTE` (NUMBER) – Quad Occupancy Rate for this room type and date
- `EXTRARTE` (NUMBER) – Extra Person Rate for this room type and date
- `GROUPID` (VARCHAR2) **NOT NULL** – Unqiue Group ID
- `WORKSTATID` (VARCHAR2) **NOT NULL** – Workstation ID
- `HOTELCODE` (VARCHAR2) **NOT NULL** – Unqiue Hotel ID
- `BLOCKDATE` (DATE) **NOT NULL** – Date for which this rate applies
- `SGLRTE` (NUMBER) – Single Occupancy Rate for this room type and date

## Synonyms
- opera (weight 4.789999999999991)