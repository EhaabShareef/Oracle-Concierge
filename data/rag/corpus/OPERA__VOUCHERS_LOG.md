# OPERA.VOUCHERS_LOG

## Columns
- `VOUCHER_ID` (NUMBER) **NOT NULL** – Unique Key to identify the voucher.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this voucher belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv_name_ID this voucher was printed/reprinted for.
- `VOUCHER_NO` (NUMBER) **NOT NULL** – Voucher number for the printed/reprinted vouchers.
- `PRINT_TYPE` (VARCHAR2) **NOT NULL** – Identify if voucher was printed (PRINT) or reprinted (REPRINT).
- `PRINT_USER` (NUMBER) **NOT NULL** – User ID who printed/reprinted the voucher.
- `PRINT_DATE` (DATE) **NOT NULL** – Date when the voucher was printed/reprinted.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.VOUCHERS_LOG.RESORT **constraint** OPERA.VOUCHERS_DETAILS.RESORT (confidence 0.9)
- OPERA.VOUCHERS_LOG.VOUCHER_NO **constraint** OPERA.VOUCHERS_DETAILS.VOUCHER_NO (confidence 0.9)
- OPERA.VOUCHERS_LOG.VOUCHER_ID **constraint** OPERA.VOUCHERS_HEADER.VOUCHER_ID (confidence 0.9)
- OPERA.VOUCHERS_LOG.RESORT **constraint** OPERA.VOUCHERS_HEADER.RESORT (confidence 0.9)
- OPERA.VOUCHERS_LOG.RESV_NAME_ID **constraint** OPERA.VOUCHERS_HEADER.RESV_NAME_ID (confidence 0.9)