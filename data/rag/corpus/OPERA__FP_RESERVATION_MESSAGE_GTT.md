# OPERA.FP_RESERVATION_MESSAGE_GTT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Action Instance ID.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `OLD_BEGIN_DATE` (DATE) – Arrival date before the reservation was updated.
- `OLD_END_DATE` (DATE) – Departure date before the reservation was updated.
- `NEW_BEGIN_DATE` (DATE) – Arrival date after the reservation was updated.
- `NEW_END_DATE` (DATE) – Departure date after the reservation was updated.
- `EVENT_PARAMETERS` (VARCHAR2) – Same as the event_parameters column of forecast processor message.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – Timestamp this record was created.

## Synonyms
- opera (weight 4.789999999999991)