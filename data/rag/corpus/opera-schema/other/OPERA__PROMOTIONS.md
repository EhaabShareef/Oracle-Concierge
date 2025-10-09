# OPERA.PROMOTIONS

## Columns
- `PROMO_SEQ_ID` (NUMBER) **NOT NULL** – Unique Identifier for  a promotion.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `PROMO_CODE` (VARCHAR2) **NOT NULL** – Short Identifier for a promotion.
- `MPCODE` (VARCHAR2) **NOT NULL** – Unique Identifier for Marketing program.
- `PROMO_NAME` (VARCHAR2) **NOT NULL** – Promotion Name.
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
- `COUPON_LENGTH` (NUMBER) – Length of coupon code.
- `COUPON_GEN_OPTION` (VARCHAR2) – Generation option. N :Numbers, U  :  upper case alpha characters only, X  :  any alpha-numeric characters (upper), C  :  Custom Format.
- `LOCKED_BY_TYPE` (VARCHAR2) – Type of the system that is managing this record: L for local and E for external system.
- `LOCKED_BY_CODE` (VARCHAR2) – Code of the system that is managing this record: local system application name or external system database id
- `INSERT_USER` (NUMBER) – Id of the user created this record.
- `INSERT_DATE` (DATE) – Timestamp when this record was created.
- `UPDATE_USER` (NUMBER) – Id of the user last updated this record.
- `UPDATE_DATE` (DATE) – Timestamp when this record was updated.
- `UPD_RESV_OUTSIDE_BOOKING_DTS` (VARCHAR2) – Indicates if reservations with this promotion can be updated outside the promotion booking dates.
- `COUPON_PREFIX` (VARCHAR2) – Any Prefix to be appended to custom coupons.
- `COUPON_SUFFIX` (VARCHAR2) – Any Suffix to be appended to custom coupons.
- `COUPON_EX_CHARS` (VARCHAR2) – Exclude Characters while generating custom coupons.
- `COUPON_GEN_FORMAT` (VARCHAR2) – Format for Custom based Random Generation option. 9 :Numbers, U  :  upper case alpha characters only, X  :  any alpha-numeric characters (upper).
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) – Link to voucher benefits codes.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `PROMO_INFORMATION` (VARCHAR2) – Information for the promotion.
- `LIMITED_TIME_PROMOTION_YN` (VARCHAR2) – Indicate if promotion is limited time use.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `AUTHORIZER_ID` (NUMBER) – Employee Application User ID who will act as the host for this guest.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROMOTIONS.RESORT **constraint** OPERA.MARKETING_PROGRAMS.RESORT (confidence 0.9)
- OPERA.PROMOTIONS.MPCODE **constraint** OPERA.MARKETING_PROGRAMS.MPCODE (confidence 0.9)
- OPERA.PROMO_SPECIAL_SERVICES.PROMO_SEQ_ID **constraint** OPERA.PROMOTIONS.PROMO_SEQ_ID (confidence 0.9)
- OPERA.PROMO_INFORMATION.PROMO_SEQ_ID **constraint** OPERA.PROMOTIONS.PROMO_SEQ_ID (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.RESORT **constraint** OPERA.PROMOTIONS.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.PROMO_CODE **constraint** OPERA.PROMOTIONS.PROMO_CODE (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.CHAIN_CODE **constraint** OPERA.PROMOTIONS.CHAIN_CODE (confidence 0.9)