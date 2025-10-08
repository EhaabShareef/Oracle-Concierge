# OPERA.AWARD_REQUESTS

## Columns
- `AWARD_REQUEST_ID` (NUMBER) **NOT NULL** – Unique award request id.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `AWARD_CODE` (VARCHAR2) **NOT NULL** – Unique Identifier for award
- `MEMBERSHIP_NO` (VARCHAR2) **NOT NULL** – Membership Number of Guest redeeming award
- `REQUEST_TIME` (DATE) – Date and Time that instant award was reuested
- `CANCEL_AGENT_ID` (VARCHAR2) – ID of agent at the property that  canceled the award
- `CANCEL_TIME` (DATE) – Date and Time that instant award was canceled
- `CONFIRMATION_NUMBER` (NUMBER) – Confirmation Number of Guest ordering/canceling an award
- `RESV_NAME_ID` (NUMBER) – Reservation name id for the guest.
- `LAST_NAME` (VARCHAR2) – Last Name of Guest with membership
- `FIRST_NAME` (VARCHAR2) – First Name of Guest with membership
- `AWARD_ORDER_NO` (VARCHAR2) – Unique Identifier assigned to that award
- `BALANCE_POINTS` (NUMBER) – Current point Balance for member
- `NEW_POINT_BALANCE` (NUMBER) – New point balance.
- `SEARCH_LAST_NAME` (VARCHAR2) – Last name enterd for guest search.
- `SEARCH_FIRST_NAME` (VARCHAR2) – First name enterd for guest search.
- `SEARCH_AWARD_DATE` (DATE) – Award date enterd for search.
- `RECORD_STATUS` (VARCHAR2) – Record status for award request.
- `PROCESSED_DATE` (DATE) – Award processed date.
- `REQUEST_AGENT_ID` (VARCHAR2) – ID of agent at the property that requested the award
- `AWARD_QTY` (NUMBER) **NOT NULL** – Quantity ordered by Guest, example: ordered 2 of award of 2 dinner

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AWARD_REQUESTS.RESORT **constraint** OPERA.AWARDS.RESORT (confidence 0.9)
- OPERA.AWARD_REQUESTS.AWARD_CODE **constraint** OPERA.AWARDS.AWARD_CODE (confidence 0.9)