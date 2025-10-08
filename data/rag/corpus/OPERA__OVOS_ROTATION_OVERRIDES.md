# OPERA.OVOS_ROTATION_OVERRIDES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal ID for the Reservation.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date the record was created.
- `ROTATION_ROOM` (VARCHAR2) **NOT NULL** – Suggested room based on the rotation.
- `OVERRIDE_ROOM` (VARCHAR2) **NOT NULL** – Selected room overriding the rotation.
- `CODE` (VARCHAR2) **NOT NULL** – Room Rotation Override Reason Code.
- `DESCRIPTION` (VARCHAR2) – Room Rotation Override Reason Description.
- `ACTION_TYPE` (VARCHAR2) – Type of action performed on the reservation.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `OVERRIDE_ID` (NUMBER) – Override room ID.
- `OVERRIDE_ROOM_POINTS` (NUMBER) – Rotation Points of selected room overriding the rotation.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `ROTATION_ROOM_POINTS` (NUMBER) – Rotation Points of suggested room based on the rotation.

## Synonyms
- opera (weight 4.789999999999991)