# OPERA.RESV_REFRESH_DETAILS

## Columns
- `RESV_REFRESH_ID` (NUMBER) **NOT NULL** – Unique ID for each Refresh.
- `REFRESH_DETAIL_ID` (NUMBER) **NOT NULL** – Unique ID for each detail Record.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID
- `AUTO_ATTACH_YN` (VARCHAR2) – Indicates if elements were successfully auto attached to the reservation.
- `PRINT_RATE_YN` (VARCHAR2) – Indicator if Print Rate Flag should be refreshed.
- `ROUTING_YN` (VARCHAR2) – Indicator if Routing Instructions should be refreshed.
- `BXGY_DISCOUNT_YN` (VARCHAR2) – Indicator if Advanced Posting Rhythm was successfully updated.
- `MOBILE_CHECKOUT_YN` (VARCHAR2) – Indicator if Mobile checkout flag was successfully updated.
- `COMMENTS` (VARCHAR2) – Comments
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_REFRESH_DETAILS.RESV_REFRESH_ID **constraint** OPERA.RESV_REFRESH_HEADER.RESV_REFRESH_ID (confidence 0.9)