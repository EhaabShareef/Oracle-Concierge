# OPERA.RESERVATION_TRANSFERS

## Columns
- `TRANSFER_FROM_RESV_NAME_ID` (NUMBER) **NOT NULL** – RESV_NAME_ID of original leg of the Itinerary.
- `TRANSFER_TO_RESORT` (VARCHAR2) **NOT NULL** – Property where the new leg of the Itinerary is created.
- `TRANSFER_TO_RESV_NAME_ID` (NUMBER) **NOT NULL** – RESV_NAME_ID of new leg of the Itinerary.
- `TRANSFER_REASON_CODE` (VARCHAR2) **NOT NULL** – Reason for transferring the reservation from one property to another.
- `TRANSFER_BUSINESS_DATE` (DATE) **NOT NULL** – The property business date when the transfer happened.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `TRANSFER_FROM_RESORT` (VARCHAR2) **NOT NULL** – Property where the original leg of the Itinerary is created.

## Synonyms
- opera (weight 4.789999999999991)