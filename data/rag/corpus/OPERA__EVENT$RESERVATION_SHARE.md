# OPERA.EVENT$RESERVATION_SHARE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EV_RES_ID_LINK` (NUMBER) **NOT NULL** – Event Reservation ID
- `RESV_ID` (NUMBER) **NOT NULL** – Reservation ID
- `BEGIN_DATE` (DATE) – Begin Date/Time of Reservation
- `END_DATE` (DATE) – End Date/Time of Reservation
- `ATTENDEES` (NUMBER) – Number of Attendees

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$RESERVATION_SHARE.RESORT **constraint** OPERA.EVENT$RESERVATION.RESORT (confidence 0.9)
- OPERA.EVENT$RESERVATION_SHARE.EV_RES_ID_LINK **constraint** OPERA.EVENT$RESERVATION.RESV_NAME_ID (confidence 0.9)