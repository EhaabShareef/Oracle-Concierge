# OPERA.RESERVATION_VOUCHER_BENEFITS

## Columns
- `RESV_VOUCHER_ID` (NUMBER) **NOT NULL** – Internal identifier for the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code of the reservation.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Link identifier for the reservation.
- `VOUCHER_NO` (VARCHAR2) **NOT NULL** – E-certificate voucher no or promotion coupon voucher no consumed.
- `VOUCHER_TYPE` (VARCHAR2) **NOT NULL** – Voucher type attached. E-certificate or Promotion coupon.
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) – Voucher benefit code linked to the record.
- `VOUCHER_BENEFIT_DTL_CODE` (VARCHAR2) – Voucher benefit code detail linked to the record.
- `STAY_DATE` (DATE) – Stay day( like day 1 or 2 etc) against which the voucher is consumed.
- `STAY_DAY` (NUMBER) – Stay day( like day 1 or 2 etc) against which the voucher is consumed.
- `BENEFIT_BASED_ON` (VARCHAR2)
- `NO_OF_UNITS` (NUMBER)
- `RATE_CODE` (VARCHAR2)
- `APPLY_SEQ` (NUMBER)
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user ID who created the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user ID who updated the record.
- `REF_TYPE_CODE` (VARCHAR2) – Linked code for OPERA E-certificate or promotion code.
- `E_CERTIFICATE_NO` (VARCHAR2) – OPERA E-certificate number.
- `RETRO_BENEFIT_YN` (VARCHAR2) – Flag indicate if the benefit was attached after check out as an retro benefit.

## Synonyms
- opera (weight 4.789999999999991)