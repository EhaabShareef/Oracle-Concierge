# OPERA.RESORT_BOOKING_STATUS

## Columns
- `STATUS` (VARCHAR2) **NOT NULL** – Booking status
- `DESCRIPTION` (VARCHAR2) – Description of the booking status
- `ALLOW_PICKUP` (VARCHAR2) – Allow a pickup for a group with this booking status
- `RETURN_TO_INVENTORY` (VARCHAR2) – Return the reservations with this booking status from the inventory
- `STATUS_TYPE` (VARCHAR2) – Type of booking status (initial)
- `STARTING_STATUS` (VARCHAR2) – Booking starting status (intial, pickup)
- `ORDER_BY` (NUMBER) – Flow sequence
- `COLOR` (VARCHAR2) – Display color for the booking status
- `SHOWDIARY_YN` (VARCHAR2) – Show the booking status in the diary
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `DEF_RESV_TYPE` (VARCHAR2) – Default reservation type
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `REASON_TYPE` (VARCHAR2) – Type of the reason for the booking status
- `CAT_STATUS_TYPE` (VARCHAR2) – Catering Status Type, describes Inventory behaviour
- `CAT_DEDUCT_INVENTORY` (VARCHAR2)
- `LOG_CATERING_YN` (CHAR) – Will store the information whether the details_ok_yn flag of allotment_header will be set to Y. This operation is done at trigger level.
- `ORMS_YN` (VARCHAR2) – Indicates that the blocks in this status will be considered by ORMS for forecasting.
- `OPPORTUNITY_YN` (VARCHAR2) – Indicates if the status code is an Opportunity status
- `FIT_STATUS_YN` (VARCHAR2) – Indicates an FIT statuscode.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DEDUCT_INVENTORY` (VARCHAR2) – Deduct the reservations with this booking status from the inventory
- `LEAD_STATUS_YN` (VARCHAR2) – Indicates if this Booking Status is an Initial Lead status.

## Synonyms
- opera (weight 4.789999999999991)