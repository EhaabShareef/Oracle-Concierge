# OPERA.TASKITEMS_ROOMS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TASKITEM_NUMBER` (NUMBER) **NOT NULL** – Task Item No. - Task that should be performed on a particular plant asset
- `ROOM` (VARCHAR2) – Guest Room No.
- `ROOM_USE_COUNT` (NUMBER) – Room usage count as of today
- `MAINT_AFTER_NIGHTS` (NUMBER) – Maintenance required after how many nights
- `LAST_ROOM_USE_COUNT` (NUMBER) – If room_use_count + last_room_use_count = maint_after_use_count then the task has to be performed on the room a workorder would be generated with the info from TASKITEMS  table

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASKITEMS_ROOMS.RESORT **constraint** OPERA.TASKITEMS.RESORT (confidence 0.9)
- OPERA.TASKITEMS_ROOMS.TASKITEM_NUMBER **constraint** OPERA.TASKITEMS.TASKITEM_NUMBER (confidence 0.9)