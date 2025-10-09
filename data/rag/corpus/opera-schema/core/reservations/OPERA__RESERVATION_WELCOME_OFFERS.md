# OPERA.RESERVATION_WELCOME_OFFERS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID of the reservation.
- `OFFER_BUSINESS_DATE` (DATE) – The business date that the offer was made.
- `WELCOME_OFFER_CODE` (VARCHAR2) – Stores the offer code, if one has been selected.
- `OFFER_STATUS` (VARCHAR2) **NOT NULL** – Identifies the status of the offer. Possible values: PENDING, REDEEMED, BYPASSED.
- `REDEMPTION_BUSINESS_DATE` (DATE) – Applicable when offer_status = REDEEMED.
- `OFFER_DESCRIPTION` (VARCHAR2) – Text describing the offer.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)