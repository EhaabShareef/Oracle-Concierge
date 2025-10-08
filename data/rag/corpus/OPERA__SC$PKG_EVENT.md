# OPERA.SC$PKG_EVENT

## Columns
- `PKG_EV_ID` (NUMBER) **NOT NULL** – Package Event ID.
- `MASTER_PKG_EV_ID` (VARCHAR2) – Master Package Event.
- `PKG_LINK` (NUMBER) **NOT NULL** – Package ID.
- `DAY_ORDER` (NUMBER) **NOT NULL** – Event Day in Package.
- `START_DATE` (DATE) **NOT NULL** – Start Time.
- `END_DATE` (DATE) **NOT NULL** – End Time.
- `EV_TYPE` (VARCHAR2) **NOT NULL** – Event Type.
- `EV_NAME` (VARCHAR2) **NOT NULL** – Event name.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ROOM` (VARCHAR2) – Room Code.
- `ROOM_SETUP` (VARCHAR2) – Room setup Code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `ROOM_RATE` (VARCHAR2) – Stores the selected rate code for the meeting room.
- `MASTER_YN` (VARCHAR2) – Indiciates if this package event has sub-events.
- `SHAREABLE_YN` (VARCHAR2) – Indicates if the function space should be booked as sharable.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_EVENT.PKG_LINK **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)
- OPERA.SC$PKG_RESOURCE_NOTES.PKG_EV_ID **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)
- OPERA.SC$PKG_MENU.PKG_EV_LINK **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)
- OPERA.SC$PKG_EVENT_NOTES.PKG_EV_ID **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)
- OPERA.SC$PKG_ITEM.PKG_EV_LINK **constraint** OPERA.SC$PKG_EVENT.PKG_EV_ID (confidence 0.9)