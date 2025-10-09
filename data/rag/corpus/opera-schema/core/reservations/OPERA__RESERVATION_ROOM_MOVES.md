# OPERA.RESERVATION_ROOM_MOVES

## Columns
- `OLD_ROOM` (VARCHAR2) **NOT NULL** – Original room number before the move.
- `NEW_ROOM` (VARCHAR2) **NOT NULL** – New room number after the move.
- `MOVE_REASON_CODE` (VARCHAR2) – Reason code for the move. Points to entity_detail table.
- `MOVE_REASON_DESC` (VARCHAR2) – Free text description of the reason for the room move.
- `MOVE_TYPE` (VARCHAR2) – Possible values are 'ROOM ASSIGNMENT' and 'ROOM MOVE'.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `GUID` (RAW) – Unique Row Identifier.
- `BUSINESS_DATE` (DATE) **NOT NULL** – The property business date when the room move happend.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID that initiated the room move.

## Synonyms
- opera (weight 4.789999999999991)