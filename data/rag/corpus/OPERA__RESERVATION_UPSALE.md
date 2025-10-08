# OPERA.RESERVATION_UPSALE

## Columns
- `ORIGINAL_ROOM_CATEGORY` (VARCHAR2) – Original room category requested by customer.
- `BUSINESS_DATE_CREATED` (DATE) – Business date the reservation was created.
- `ORIGINAL_RATE_CODE` (VARCHAR2) – Original Rate Code requested by customer.
- `ORIGINAL_TOTAL_AMOUNT` (NUMBER) – Original total amount requested by customer.
- `ORIGINAL_NIGHTS` (NUMBER) – Original nights requested by customer.
- `ORIGINAL_PRODUCTS` (VARCHAR2) – Original products requested by customer.
- `ORIGINAL_CURRENCY_CODE` (VARCHAR2) – Original currency code.
- `UPSELL_ROOM_CATEGORY` (VARCHAR2) – The room category to which the reservation was upsold.
- `FIRST_NIGHT_UPSELL_AMT` (NUMBER) – The upsell amount of the first night.
- `TOTAL_UPSELL_MONEY_AMT` (NUMBER) – The upsell total amount for the stay
- `INACTIVE_DATE` (DATE) – The date the upsell was cancelled.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPSELL_RULE_ID` (NUMBER) – ID of the Upsell rule used.
- `FIRST_NIGHT_UPSELL_CHARGE` (NUMBER) – Incremental Upsell charges for the first night.
- `TOTAL_UPSELL_CHARGE` (NUMBER) – Incremental Upsell charges for the whole stay.
- `ORIGINAL_FIXED_RATE_YN` (VARCHAR2) – Original rate code was a fixed rate.
- `TOTAL_UPSELL_POINTS` (NUMBER) – Total points charged for upgrade.
- `TOTAL_ACTUAL_RATE` (NUMBER) – Total Actual Rate for the entire stay in the target room category.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID of the source reservation.
- `ORIGINAL_ALLOTMENT_HEADER_ID` (NUMBER) – Original Allotment Header ID.

## Synonyms
- opera (weight 4.789999999999991)