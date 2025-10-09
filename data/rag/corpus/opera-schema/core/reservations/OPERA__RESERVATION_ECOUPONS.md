# OPERA.RESERVATION_ECOUPONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID that uniquely identifies a reservation.
- `ECOUPON_CODE` (VARCHAR2) **NOT NULL** – The eCoupon code attached to the reservation.
- `AUTO_ATTACHED_YN` (VARCHAR2) – Indicates if the eCoupon was attached during check-in based on the attached rate code.
- `QTY_ALLOCATED` (NUMBER) – Allocated quantity of eCoupons.
- `QTY_USED` (NUMBER) – Used quantity of eCoupons.
- `ECOUPON_REASON` (VARCHAR2) – Reason for awarding the eCoupon.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `ECOUPON_ID` (NUMBER) **NOT NULL** – Primary Key based on Sequence.
- `RATE_CODE` (VARCHAR2) – A rate code associated with this eCoupon.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `WELCOME_OFFER_MODE_YN` (VARCHAR2) – The welcome offer mode indicator associated with this eCoupon.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_ECOUPONS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_ECOUPONS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)