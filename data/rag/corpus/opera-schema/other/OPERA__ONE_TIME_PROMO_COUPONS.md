# OPERA.ONE_TIME_PROMO_COUPONS

## Columns
- `COUPON_ID` (NUMBER) **NOT NULL** – Seq no of the coupon. Batch Code and coupon id need to be unique across all systems of opera in an interface environment.
- `COUPON_CODE` (VARCHAR2) **NOT NULL** – Identify the coupon.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code for ASP.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `PROMOTION_CODE` (VARCHAR2) **NOT NULL** – Promotion code.
- `STATUS` (VARCHAR2) – Status of the coupon
- `USED_IN_RESV_NAME_ID` (NUMBER) – Reservation id in which coupon is used.
- `USED_IN_RESV_RESORT` (VARCHAR2) – Property code where coupon is used.
- `INACTIVE_DATE` (DATE) – Inactive date.
- `EXPORT_DATE` (DATE) – Date on which export was run.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `BATCH_CODE` (VARCHAR2) **NOT NULL** – Batch code of generation. Part of primary key. Batch Code and coupon id need to be unique across all systems of opera in an interface environment.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Last Date the record was updated.

## Synonyms
- opera (weight 4.789999999999991)