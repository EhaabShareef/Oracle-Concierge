# OPERA.ROOM_MAINTENANCE

## Columns
- `MAINTENANCE_ID` (NUMBER) **NOT NULL** – Internal maintenance id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room number
- `MAINTENANCE_CODE` (VARCHAR2) **NOT NULL** – Maintenance code
- `REMARKS` (VARCHAR2) **NOT NULL** – Maintenance remarks
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESOLVED_BY` (NUMBER) – User who resolved
- `RESOLVED_DATE` (DATE) – Date the user resolved
- `ASSIGNED_TO` (NUMBER) – User who has been assigned this task.
- `ASSIGNED_BY` (NUMBER) – User who assigned the task.
- `EXPECTED_BY` (DATE) – Date when this task is due.
- `ASSIGNED_DATE` (DATE) – Date when the task was assigned.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_MAINTENANCE.RESORT **constraint** OPERA.MAINTANENCE_CODES.RESORT (confidence 0.9)
- OPERA.ROOM_MAINTENANCE.MAINTENANCE_CODE **constraint** OPERA.MAINTANENCE_CODES.MAINTENANCE_CODE (confidence 0.9)
- OPERA.ROOM_MAINTENANCE_IMAGES.MAINTENANCE_ID **constraint** OPERA.ROOM_MAINTENANCE.MAINTENANCE_ID (confidence 0.9)