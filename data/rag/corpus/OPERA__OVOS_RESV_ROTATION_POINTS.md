# OPERA.OVOS_RESV_ROTATION_POINTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal ID for the Reservation.
- `ROTATION_ID` (NUMBER) **NOT NULL** – Internal ID for the Room Rotation Record.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date the record was created.
- `ROOM` (VARCHAR2) **NOT NULL** – Room Number.
- `BEGIN_DATE` (DATE) – Date when room was occupied by the guest check in or room move
- `END_DATE` (DATE) – Date when guest departed the room after check out or room move
- `POINT_TYPE` (VARCHAR2) – Points Type. R=points per 1$revenue, S=Points per stay, N=Points per Night, C=Rate Code Points.
- `AMOUNT` (NUMBER) – Nights or Revenue Amount.
- `POINTS` (NUMBER) – Rotation Points for the room.
- `CONTRACT_ID` (NUMBER) – Internal Contract ID.
- `ADJ_CODE` (VARCHAR2) – Adjustment Reason Code.
- `DESCRIPTION` (VARCHAR2) – Reason for Adjustment.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `FORECASTED_POINTS` (NUMBER) – Forecasted Rotation Points for the room.

## Synonyms
- opera (weight 4.789999999999991)