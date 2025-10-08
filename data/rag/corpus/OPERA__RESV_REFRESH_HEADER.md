# OPERA.RESV_REFRESH_HEADER

## Columns
- `RESV_REFRESH_ID` (NUMBER) **NOT NULL** – Unique ID for each Refresh.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `AUTO_ATTACH_RULE` (VARCHAR2) – Reservation Auto Attach Rule Code.
- `CHECKED_IN_YN` (VARCHAR2) – Indicator if Checked In Reservation should be refreshed.
- `PRE_ARRIVAL_YN` (VARCHAR2) – Indicator if reservations that are due to arrival after request for Rewards Profile information should be refreshed.
- `FUTURE_ARRIVAL_YN` (VARCHAR2) – Indicator if Future Reservations Arriving within specified Range should be refreshed.
- `FUTURE_ARRIVAL_FROM` (DATE) – Begin Date of the range of Arrival Dates to be refreshed.
- `FUTURE_ARRIVAL_TO` (DATE) – End Date of the range of Arrival Dates to be refreshed.
- `PRINT_RATE_YN` (VARCHAR2) – Indicator if Print Rate Flag should be refreshed.
- `ROUTING_YN` (VARCHAR2) – Indicator if Routing Instruction should be refreshed.
- `BXGY_DISCOUNT_YN` (VARCHAR2) – Indicator if Posting Rhythm flag should be refreshed.
- `MOBILE_CHECKOUT_YN` (VARCHAR2) – Indicator if Mobile checkout flag should be refreshed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `REFRESH_TYPE` (VARCHAR2) **NOT NULL** – Type of Refresh: AUTO_ATTACH_ELEMENT, RATE_ATTRIBUTE

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_REFRESH_DETAILS.RESV_REFRESH_ID **constraint** OPERA.RESV_REFRESH_HEADER.RESV_REFRESH_ID (confidence 0.9)
- OPERA.RESV_REFRESH_FILTERS.RESV_REFRESH_ID **constraint** OPERA.RESV_REFRESH_HEADER.RESV_REFRESH_ID (confidence 0.9)