# OPERA.KIOSK_IFC_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ADVANCE_BILL_AT_CHECKIN_YN` (VARCHAR2) – Advance bill at checkin by KIOSK YN.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `ALLOW_CHECKOUT_WINDOWS` (VARCHAR2) – Contains folio window numbers separated by comma..
- `CHECKOUT_PAYEE_GUEST_YN` (VARCHAR2) – Allow checkout for reservations that are paid only by Guest.
- `ALLOW_CHECKIN_YN` (VARCHAR2) – Allow Check-In from Kiosk.
- `ALLOW_CHECKOUT_YN` (VARCHAR2) – Allow Check-Out from Kiosk.
- `NAME_VALIDATION_YN` (VARCHAR2) – Enforce validation of guest name received from the Kiosk against reservation.
- `ALLOWED_RATE_CODES` (VARCHAR2) – Allowed Rate Codes to be used by Kiosk.
- `REPORT_GENERATION_TYPE` (VARCHAR2) – Report Generation Type(PRINT/FILE/DATA).
- `CHECKIN_START_TIME` (DATE) – Allows Check-in from the start time in format HH24:mi:ss.
- `CHECKIN_STOP_TIME` (DATE) – Allows check-in until stop time in format HH24:mi:ss.
- `CHECKOUT_START_TIME` (DATE) – Allows check-out operations from start time in format HH24:mi:ss.
- `CHECKOUT_STOP_TIME` (DATE) – Allows check-out until stop time in format HH24:mi:ss.
- `DEFAULT_MARKET_CODE` (VARCHAR2) – Default market code used by kiosk if market code on rate code setup is left blank.
- `DEFAULT_SOURCE_CODE` (VARCHAR2) – Default source code used by kiosk if source code on rate code setup is left blank.
- `AVAILABLE_PACKAGE_CODES` (VARCHAR2) – Allowed Package Codes to be used by Kiosk.
- `RMTY_UPD_RATE_CHNG_YN` (VARCHAR2) – Allow room type change through kiosk only if the same rate code available.
- `CKIN_PAYMENT_METHODS` (VARCHAR2) – Methods of payments that are valid for the KIOSK to check in a guest.
- `PRINT_PAYEE_GUEST_YN` (VARCHAR2) – Print only those windows paid by guest
- `CHANNEL_CODE` (VARCHAR2) **NOT NULL** – Contains value "KIOSK" for all Kiosk setup records and all other records will have a valid GDS Host ID.
- `PRICE_DELTA_UP_PCT` (NUMBER) – Price tolerance for reservation modification - upper bound.
- `PRICE_DELTA_LOW_PCT` (NUMBER) – Price tolerance for reservation modification - lower bound.
- `EXT_CC_AUTHORIZATION_YN` (VARCHAR2) – Credit Card Authorization by 3rd party systems YN.
- `RMTY_UPD_MULT_RATE_YN` (VARCHAR2) – Allow room type change through kiosk only if no multiple rate codes on the reservation.

## Synonyms
- opera (weight 4.789999999999991)