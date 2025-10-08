# OPERA.FOLIO_PURGE_RESV_LIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation ID.
- `NAME_ID` (NUMBER) **NOT NULL** – Internal ID that links to NAME.name_id.
- `GUEST_LAST_NAME` (VARCHAR2) – Last name of guest.
- `GUEST_FIRST_NAME` (VARCHAR2) – First name of Guest.
- `ARRIVAL` (DATE) – Arrival date of guest reservation.
- `DEPARTURE` (DATE) – Departure date of guest reservation.
- `RESV_STATUS` (VARCHAR2) – Reservation status.
- `TRAVEL_AGENT_ID` (NUMBER) – The name_id of the travel agent profile attached to this reservation.
- `SOURCE_ID` (NUMBER) – The name_id of the source profile attached to this reservation.
- `COMPANY_ID` (NUMBER) – The name_id of the company profile attached to this reservation.

## Synonyms
- opera (weight 4.789999999999991)