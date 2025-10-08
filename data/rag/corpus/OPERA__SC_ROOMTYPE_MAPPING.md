# OPERA.SC_ROOMTYPE_MAPPING

## Columns
- `MAP_ID` (NUMBER) **NOT NULL** – RoomType Mapping ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the PMS room category belongs to.
- `SC_ROOM_CATEGORY` (VARCHAR2) – S&C RoomType
- `PMS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – PMS RoomType
- `ORDER_BY` (NUMBER) – Display Order
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `SC_RESORT` (VARCHAR2) **NOT NULL** – The property that the SC room category belongs to.
- `SC_RETURN_CATEGORY` (VARCHAR2) – S&C Return Category for non-mapped PMS roomstypes.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC_ROOMTYPE_MAPPING.SC_ROOM_CATEGORY **constraint** OPERA.SC_ROOMTYPES.ROOM_CATEGORY (confidence 0.9)
- OPERA.SC_ROOMTYPE_MAPPING.SC_RESORT **constraint** OPERA.SC_ROOMTYPES.RESORT (confidence 0.9)