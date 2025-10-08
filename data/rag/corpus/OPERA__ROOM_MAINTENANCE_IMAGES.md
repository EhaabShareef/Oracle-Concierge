# OPERA.ROOM_MAINTENANCE_IMAGES

## Columns
- `MAINTENANCE_IMAGE_ID` (NUMBER) **NOT NULL** – Unique Image Id using sequence WORKORDER_SEQNO.
- `MAINTENANCE_ID` (NUMBER) **NOT NULL** – Maintenance task id associated with task.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `FILE_TYPE` (VARCHAR2) **NOT NULL** – File type GIF IMG etc.
- `CREATE_DATE` (DATE) **NOT NULL** – Image Creation DateTime.
- `FILE_NAME` (VARCHAR2) – Image File Name.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_MAINTENANCE_IMAGES.MAINTENANCE_ID **constraint** OPERA.ROOM_MAINTENANCE.MAINTENANCE_ID (confidence 0.9)