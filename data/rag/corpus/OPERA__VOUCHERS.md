# OPERA.VOUCHERS

## Columns
- `END_DATE` (DATE) – Voucher End date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record..
- `VOUCHER_ID` (NUMBER) **NOT NULL** – Unique ID to identify the voucher.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this voucher belongs to.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type for the voucher.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level for the voucher.
- `BEGIN_DATE` (DATE) **NOT NULL** – Voucher Begin date.
- `VOUCHER_AMOUNT` (NUMBER) **NOT NULL** – Voucher value in property currency.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `VALIDITY` (VARCHAR2) – Identifies the validity of the voucher. Possible valuesL: EOD (next day's End of Day) / CO (until Check Out).
- `MAX_VOUCHERS_PER_CHECK` (NUMBER) – Maximum number of vouchers that can be applied to a single check.

## Synonyms
- opera (weight 4.789999999999991)