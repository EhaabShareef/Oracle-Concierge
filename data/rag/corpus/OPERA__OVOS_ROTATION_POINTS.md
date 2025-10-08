# OPERA.OVOS_ROTATION_POINTS

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BEGIN_DATE` (DATE) **NOT NULL** – Beginning Date of periodic assignment.
- `END_DATE` (DATE) – Ending Date of periodic assignment.
- `ROOM` (VARCHAR2) **NOT NULL** – Room ID.
- `CONTRACT_ID` (NUMBER) – Contract ID.
- `RANDOM_POINTS` (NUMBER) – Randomly generated points for initial assignment.
- `CALCULATED_POINTS` (NUMBER) – Calculated points based on the reservation.
- `AVERAGE_POINTS` (NUMBER) – Average points assigned to the room when room is enrolled into the rental.
- `ADJUSTMENT_POINTS` (NUMBER) – Manually adjusted points.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date and time when record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date and time when record was updated.
- `FORECASTED_POINTS` (NUMBER) – Forecasted Rotation Points for the room.
- `BALANCE_FORWARD_POINTS` (NUMBER) – Stores the beginning balance points from an external legacy system.
- `OOO_OOS_POINTS` (NUMBER) – Points calculated during the time a room is placed Out Of Order/Service.
- `MANUAL_ADJUSTMENT_POINTS` (NUMBER) – Stores special (ad hoc) points manually entered at the discretion of the user.

## Synonyms
- opera (weight 4.789999999999991)