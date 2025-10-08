# OPERA.SERVICE_REQUEST_ACTION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Primary Key ID.
- `SERVICE_REQUEST_ID` (NUMBER) **NOT NULL** – Links to RESORT_SERVICE_REQUESTS.SERVICE_REQUEST_ID
- `RESV_NAME_ID` (NUMBER) – Stores the Reservation ID and is applicable if  request is linked to a reservation.
- `NAME_ID` (NUMBER) – Stores the Profile ID and is applicable if  request is linked to a profile.
- `ROOM` (VARCHAR2) – Stores the Room Number ID and is applicable if  request is linked to a room.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type applied to the request.
- `ACTION_DESCRIPTION` (VARCHAR2) – Open, edit_open, complete, edit_completed, close requests.
- `MODULE` (VARCHAR2) – Form name that generated this action.
- `TERMINAL` (VARCHAR2) – User Workstation ID.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the action.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)