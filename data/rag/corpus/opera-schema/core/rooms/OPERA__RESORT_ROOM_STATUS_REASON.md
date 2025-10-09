# OPERA.RESORT_ROOM_STATUS_REASON

## Columns
- `REASON_CODE` (VARCHAR2) **NOT NULL** – Reason code for the room status
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for the room status reason
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `ORDER_BY` (NUMBER) – Display Sequence

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_REPAIRS.RESORT **constraint** OPERA.RESORT_ROOM_STATUS_REASON.RESORT (confidence 0.9)
- OPERA.ROOM_REPAIRS.REASON_CODE **constraint** OPERA.RESORT_ROOM_STATUS_REASON.REASON_CODE (confidence 0.9)