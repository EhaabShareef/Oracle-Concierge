# OPERA.ECOUPON$_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ECOUPON_CODE` (VARCHAR2) **NOT NULL** – eCoupon Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – eCoupon Description.
- `DEFAULT_QUANTITY` (NUMBER) – Default quantity of the eCoupon.
- `WELCOME_OFFER_YN` (VARCHAR2) – Indicates if eCoupon can be used as part of the welcome offer.
- `INACTIVE_DATE` (DATE) – The date the eCoupon is inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ORDER_BY` (NUMBER) – eCoupon display sequence during the booking process.
- `TARGET_ROOM` (VARCHAR2) **NOT NULL** – Charges coming with this eCoupon will be routed to this Pseudo room.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ECOUPON_RATE_CODES.RESORT **constraint** OPERA.ECOUPON$_CODES.RESORT (confidence 0.9)
- OPERA.ECOUPON_RATE_CODES.ECOUPON_CODE **constraint** OPERA.ECOUPON$_CODES.ECOUPON_CODE (confidence 0.9)