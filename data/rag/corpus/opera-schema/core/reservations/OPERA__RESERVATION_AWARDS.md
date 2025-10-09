# OPERA.RESERVATION_AWARDS

> Reservation Awards

## Columns
- `RESV_AWARD_ID` (NUMBER) **NOT NULL** – Internal primary key
- `ISSUED_AWARD_ID` (NUMBER) – External reference to the ID of the Award Record
- `AWARD_VOUCHER_NO` (VARCHAR2) – External unique reference to the Award Voucher
- `RESORT` (VARCHAR2) – Property where award is consumed
- `AWARD_STATUS` (VARCHAR2) – Current status of the award
- `DATE_AWARDED` (DATE) – Date when award was issued
- `CONSUMPTION_DATE` (DATE) – Date the award was consumed
- `POINTS_REQUIRED` (NUMBER) – Number of points required by the award
- `RATE_CODE` (VARCHAR2) – Rate code for which the award was valid in case of a rate award
- `ROOM_LABEL` (VARCHAR2) – Room label booked along with rate_code
- `FROM_ROOM_LABEL` (VARCHAR2) – Room label before the upgrade in case of an upgrade award
- `TO_ROOM_LABEL` (VARCHAR2) – Room label after the upgrade for an upgrade award
- `PRODUCT` (VARCHAR2) – Product code for which the award was issued, in case of a product award
- `AWARD_CANCELLATION_NO` (NUMBER) – Unique id for the award cancellation if cancelled
- `AWARD_CANCEL_DATE` (DATE) – When award was cancelled
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `STAY_DATE` (DATE) – Stay date for which award is used
- `PRODUCT_ID` (NUMBER) – Internal reservation_product id
- `CANCEL_PENALTY_POINTS` (NUMBER) – Number of cancel penalty points.
- `CANCEL_PENALTY_DAYS` (NUMBER) – Number of cancel penalty days.
- `CANCEL_POLICY_TYPE` (VARCHAR2) – Type of cancel policy.
- `NUMBER_OF_NIGHTS` (NUMBER) – Number of nights cancel policy is applicable.
- `ACTUAL_CANCEL_POINTS` (NUMBER) – Actual penalty points applied while cancelling the reservation_award record.
- `CAN_CANCEL_YN` (VARCHAR2) – Indicates if the reservation award record can be cancelled.
- `INV_ROOM_CATEGORY` (VARCHAR2) – The room category which is valid for this property.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code
- `AWARD_TYPE` (VARCHAR2) **NOT NULL** – Award which is issued
- `RESV_NAME_ID` (NUMBER) – Reservation id for which the awards were issued
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership for which the award is issued

## Synonyms
- opera (weight 4.789999999999991)