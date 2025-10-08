# OPERA.RESORT_GUARANTEES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `GUARANTEE_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this confirm code. A member of the primary key (confirm_class, confirm_co
- `CLOSING_PROBABILITY` (NUMBER) – A probability to have a revenue out of the reservation guaranted by this guaranted code
- `SHORT_DESCRIPTION` (VARCHAR2) **NOT NULL** – The short description of this confirm code. Used in drop lists.
- `LONG_DESCRIPTION` (VARCHAR2) – The long description of this confirm code.
- `GDS_SHORT_DESCRIPTION` (VARCHAR2) – External GDS Description
- `CASH_BASIS_YN` (VARCHAR2) – Is a reservation with this confirm code on a cash basis? Y/N
- `CRO_ALLOWED_YN` (VARCHAR2) – Is the CRO allowed to use this confirm code? Y/N
- `PHONE_REQUIRED_YN` (VARCHAR2) – Is a phone # required when using this confirm code? Y/N
- `ADDRESS_REQUIRED_YN` (VARCHAR2) – Is an address required when using this confirm code? Y/N
- `CREDIT_CARD_REQUIRED_YN` (VARCHAR2) – Credit card needed
- `MANDATORY_ARR_TIME_YN` (VARCHAR2) – Arrival Time needed
- `RESERVE_INVENTORY_YN` (VARCHAR2) – Deduct or Non Deduct code
- `DEPOSIT_REQUIRED_YN` (VARCHAR2) – Deposit required Y/N
- `ORDER_BY` (NUMBER) – The order these confirm codes should be displayed when a user selects one.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `BOOKING_STATUS` (VARCHAR2) – Booking status (Initial, Open)
- `BOOKING_STATUS_ORDER` (VARCHAR2) – Order of booking status
- `CAN_DELETE_YN` (VARCHAR2) – Can this code be deleted
- `CC_VERIFY_CODE_REQUIRED_YN` (VARCHAR2) – Used for GDS channels and indicates the requirement of verification code.
- `CC_PENDING_DAYS` (NUMBER) – Indicates the number of days that auto mass cancellation will wait before cancelling reservation.
- `AUTO_CANCEL_RES_YN` (VARCHAR2) – Indicates whether a reservation of this type will be auto cancelled if no payment or CC is not received.
- `INTERNAL_YN` (VARCHAR2) – Indicates an Internal Guarantee Code, which can not be changed by the user, i.e. CHECKED IN, GDS-SESSION.
- `RESTRICTED_YN` (VARCHAR2) – Restricts the ability to change Stay Period / Reservation Type.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_GUARANTEES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)