# OPERA.ROOM$SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room Code
- `SETUPCODE_ID` (NUMBER) **NOT NULL** – Setup Code ID
- `SETUP_CODE` (VARCHAR2) **NOT NULL** – Setup Code
- `SETUP_TIME` (NUMBER) – Setup Time in Minutes
- `SETDOWN_TIME` (NUMBER) – Setdown Time in Minutes
- `OCC_MIN` (NUMBER) – Minimum Occupancy
- `OCC_MAX` (NUMBER) – Maximum Occupancy
- `DEFAULT_YN` (VARCHAR2) – Default Setup Style ?
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM$SETUP.RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)
- OPERA.ROOM$SETUP.ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)
- OPERA.SC$PKG_EVENT_SETUP.RESORT **constraint** OPERA.ROOM$SETUP.RESORT (confidence 0.9)
- OPERA.SC$PKG_EVENT_SETUP.ROOM **constraint** OPERA.ROOM$SETUP.ROOM (confidence 0.9)
- OPERA.SC$PKG_EVENT_SETUP.ROOM_SETUP **constraint** OPERA.ROOM$SETUP.SETUP_CODE (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM **constraint** OPERA.ROOM$SETUP.ROOM (confidence 0.9)
- OPERA.EVENT$RESERVATION.SETUP_CODE **constraint** OPERA.ROOM$SETUP.SETUP_CODE (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM_RESORT **constraint** OPERA.ROOM$SETUP.RESORT (confidence 0.9)
- OPERA.ROOM$SETUP.SETUPCODE_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)