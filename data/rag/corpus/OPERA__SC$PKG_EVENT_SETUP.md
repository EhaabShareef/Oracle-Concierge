# OPERA.SC$PKG_EVENT_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `PKG_LINK` (NUMBER) **NOT NULL** – Package ID
- `PKG_EV_ID` (NUMBER) **NOT NULL** – Package Event ID.
- `ROOM` (VARCHAR2) **NOT NULL** – Room which is linked to the package event.
- `ROOM_SETUP` (VARCHAR2) **NOT NULL** – Room setup code linked to the space.
- `ORDER_BY` (NUMBER) – The sequence in which the setup codes are displayed.
- `DEFAULT_YN` (VARCHAR2) – Only one of the selected setup styles will be marked as default.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_EVENT_SETUP.RESORT **constraint** OPERA.ROOM$SETUP.RESORT (confidence 0.9)
- OPERA.SC$PKG_EVENT_SETUP.ROOM **constraint** OPERA.ROOM$SETUP.ROOM (confidence 0.9)
- OPERA.SC$PKG_EVENT_SETUP.ROOM_SETUP **constraint** OPERA.ROOM$SETUP.SETUP_CODE (confidence 0.9)