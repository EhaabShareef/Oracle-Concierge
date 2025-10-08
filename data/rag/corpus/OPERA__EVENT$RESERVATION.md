# OPERA.EVENT$RESERVATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Event Reservation ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `BEGIN_DATE` (DATE) **NOT NULL** – Reservation Begin Date/Time
- `END_DATE` (DATE) **NOT NULL** – Reservation End Date/Time
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PKG_ID` (NUMBER) – Package ID
- `ROOM` (VARCHAR2) – Reserved Room
- `ROOM_CLASS` (VARCHAR2) – Room Class
- `ROOM_CATEGORY` (VARCHAR2) – Room Category
- `SETUP_CODE` (VARCHAR2) – Room Setup Code
- `SETUP_DESC` (VARCHAR2) – Room Setup Description
- `SETUP_TIME` (NUMBER) – Setup Time in Minutes
- `SETDOWN_TIME` (NUMBER) – SetDown Time in Minutes
- `ATTENDEES` (NUMBER) – Attendees
- `REVENUE_TYPE` (VARCHAR2) – Revenue Type
- `RATECODE` (VARCHAR2) – Room Ratecode
- `FIXED_RATE_YN` (VARCHAR2) – Fixed Rate
- `HOURLY_YN` (VARCHAR2) – Hourly Rate
- `RATE_AMOUNT` (NUMBER) – Room Rate Amount
- `SHARED_YN` (VARCHAR2) – Shared Functionspace
- `DONT_MOVE_YN` (VARCHAR2) – Dont allow Roommove
- `NOISY_YN` (VARCHAR2) – Noisy Event
- `DISCOUNT_AMOUNT` (NUMBER) – Discount Amount
- `DISCOUNT_PERCENTAGE` (NUMBER) – Discount Percentage
- `DISCOUNT_REASON_CODE` (VARCHAR2) – Reason for giving Discount
- `UPDATE_DATE` (DATE) – The date the record was modified
- `ROOM_RESORT` (VARCHAR2)
- `MINIMUM_REVENUE_YN` (VARCHAR2) – Specifies if minimum revenue should be enforced for this event.
- `MINIMUM_REVENUE` (NUMBER) – Minimum revenue when booked from the web.
- `RENTAL_AMOUNT` (NUMBER) – The actual room rent for the rate code used for the space.
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INSERT_USER` (NUMBER) – The user that created the record
- `RATE_TYPE` (VARCHAR2) – Identifies how Rate is sold, per Person, per Room, etc.
- `INC_SETUP_IN_HOURLY_RATE_YN` (VARCHAR2) – Stores the INCLUDE_SETUP_IN_HOURLY_RATE parameter value at the time this rate was calculated hourly for the first time.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$RESERVATION.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.EVENT$RESERVATION.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM **constraint** OPERA.ROOM$RATES.ROOM (confidence 0.9)
- OPERA.EVENT$RESERVATION.RATECODE **constraint** OPERA.ROOM$RATES.RATE_CODE (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM_RESORT **constraint** OPERA.ROOM$RATES.RESORT (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM **constraint** OPERA.ROOM$SETUP.ROOM (confidence 0.9)
- OPERA.EVENT$RESERVATION.SETUP_CODE **constraint** OPERA.ROOM$SETUP.SETUP_CODE (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM_RESORT **constraint** OPERA.ROOM$SETUP.RESORT (confidence 0.9)
- OPERA.EVENT$RESERVATION.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.EVENT$RESERVATION_SHARE.RESORT **constraint** OPERA.EVENT$RESERVATION.RESORT (confidence 0.9)
- OPERA.EVENT$RESERVATION_SHARE.EV_RES_ID_LINK **constraint** OPERA.EVENT$RESERVATION.RESV_NAME_ID (confidence 0.9)