# OPERA.VOUCHERS_HEADER

## Columns
- `VOUCHER_ID` (NUMBER) **NOT NULL** – Unique ID to identify the voucher.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this voucher belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv_name_ID this voucher belongs to.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type for the voucher.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level for the voucher.
- `VOUCHER_AMOUNT` (NUMBER) **NOT NULL** – Voucher Amount.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.VOUCHERS_HEADER.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.VOUCHERS_HEADER.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.RESORT **constraint** OPERA.VOUCHERS_HEADER.RESORT (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.VOUCHER_ID **constraint** OPERA.VOUCHERS_HEADER.VOUCHER_ID (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.RESV_NAME_ID **constraint** OPERA.VOUCHERS_HEADER.RESV_NAME_ID (confidence 0.9)
- OPERA.VOUCHERS_LOG.VOUCHER_ID **constraint** OPERA.VOUCHERS_HEADER.VOUCHER_ID (confidence 0.9)
- OPERA.VOUCHERS_LOG.RESORT **constraint** OPERA.VOUCHERS_HEADER.RESORT (confidence 0.9)
- OPERA.VOUCHERS_LOG.RESV_NAME_ID **constraint** OPERA.VOUCHERS_HEADER.RESV_NAME_ID (confidence 0.9)