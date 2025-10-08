# OPERA.TEMPLATE_PROMOTIONS

## Columns
- `PROMO_CODE` (VARCHAR2) **NOT NULL** – Short Identifier for a promotion.
- `MPCODE` (VARCHAR2) **NOT NULL** – Unique Identifier for Marketing program.
- `PROMO_NAME` (VARCHAR2) – Promotion Name.
- `BOOKING_STARTDATE` (DATE) – First Date Bookings can be made using the promotion.
- `BOOKING_ENDDATE` (DATE) – Last Date Bookings can be made using the promotion.
- `STAY_STARTDATE` (DATE) – First Date a guest can stay for the promotion.
- `STAY_ENDDATE` (DATE) – End Date a guest can stay for the promotion.
- `CATEGORY` (VARCHAR2) – Type of Promotion.
- `CATEGORY_DESC` (VARCHAR2) – Description of Promotion.
- `CHECKIN_TIME` (DATE) – CheckIn Time for Promotion.
- `CHECKOUT_TIME` (DATE) – Check Out Time for Promotion.
- `PROMO_INSTRUCTIONS` (VARCHAR2) – Promotion Instructions for the property.
- `UPGRADE_ALLOWED_YN` (VARCHAR2) – Indicates if upgrades are allowed for the promotion.
- `ID_REQUIRED_YN` (VARCHAR2) – Indicates if an id is required for the promotion.
- `ID_REQUIRED_DESC` (VARCHAR2) – Description of id requirements.
- `SET_OR_ACCOUNT_FLAG` (VARCHAR2) – Indicates if set(S) or account (a) is required for booking.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `PROMO_INFORMATION` (VARCHAR2) – Information for the promotion.
- `MEMBERSHIP_TYPE` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `LIMITED_TIME_PROMOTION_YN` (VARCHAR2) – Indicate if promotion is limited time use.
- `COUPON_LENGTH` (NUMBER) – Length of coupon code.
- `UPD_RESV_OUTSIDE_BOOKING_DTS` (VARCHAR2) – Indicates if reservations with this promotion can be updated outside the promotion booking dates.
- `COUPON_PREFIX` (VARCHAR2) – Any Prefix to be appended to custom coupons.
- `COUPON_SUFFIX` (VARCHAR2) – Any Suffix to be appended to custom coupons.
- `COUPON_EX_CHARS` (VARCHAR2) – Exclude Characters while generating custom coupons.
- `COUPON_GEN_FORMAT` (VARCHAR2) – Format for Custom based Random Generation option. 9 :Numbers, U  :  upper case alpha characters only, X  :  any alpha-numeric characters (upper).
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) – Identifier for a voucher benefit.
- `COUPON_GEN_OPTION` (VARCHAR2) – Generation option. N :Numbers, U  :  upper case alpha characters only, X  :  any alpha-numeric characters (upper), C  :  Custom Format.

## Synonyms
- opera (weight 4.789999999999991)