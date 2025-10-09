# OPERA.OPERA_VOUCHER_BENEFITS_GTT

## Columns
- `TAB_NAME` (VARCHAR2) **NOT NULL** – Name of the table stored
- `TAB_ROW_ID` (NUMBER) **NOT NULL** – Primary key.
- `SELECTED_YN` (VARCHAR2) – Flag to mark the records.
- `RESORT` (VARCHAR2) – Reservation property code.
- `RESV_NAME_ID` (NUMBER) – Reservation ID.
- `RESV_PROMOTION` (VARCHAR2)
- `VOUCHER_NO` (VARCHAR2) – Voucher number to be processed.
- `VOUCHER_TYPE` (VARCHAR2) – Voucher type. Valid values : E-CERTIFICATE,PROMOTION.
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) – Voucher benefit code.
- `VOUCHER_BENEFIT_DTL_CODE` (VARCHAR2) – Voucher benefit detail code.
- `STAY_DATE` (DATE) – Stay date for the reservation.
- `STAY_DAY` (NUMBER) – Stay day for the reservation starting from arrival date.
- `BENEFIT_BASED_ON` (VARCHAR2) – Benefit based on.
- `NO_OF_UNITS` (NUMBER) – No of units.
- `VOU_RATE_CODE` (VARCHAR2) – Rate code on voucher benefit.
- `RESV_RATE_CODE` (VARCHAR2) – Rate code on reservation.
- `APPLY_SEQ` (NUMBER) – Apply sequence.
- `RETRO_BENEFIT_YN` (VARCHAR2) – Retro benefit flag.
- `E_CERTIFICATE_NO` (VARCHAR2) – Opera E-Certificate number.
- `REF_TYPE_CODE` (VARCHAR2) – Type of voucher referred.
- `INACTIVE_DATE` (DATE) – Date record is inactivated.
- `EXP_DATE` (DATE) – Date of expiry.
- `ERR_DESC` (VARCHAR2) – Error description.
- `ERR_CODE` (VARCHAR2) – Error code.
- `RESV_VOUCHER_ID` (NUMBER) – Reservation voucher id.
- `SYS_STATUS` (VARCHAR2) – Record status.
- `VALID_FLG` (VARCHAR2) – Flag indicating valid status.

## Synonyms
- opera (weight 4.789999999999991)