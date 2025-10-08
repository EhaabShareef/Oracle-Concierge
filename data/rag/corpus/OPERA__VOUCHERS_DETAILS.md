# OPERA.VOUCHERS_DETAILS

> This table stores the printed vouchers information for each stay day.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this voucher belongs to.
- `VOUCHER_NO` (NUMBER) **NOT NULL** – Unique voucher number per property.
- `VOUCHER_ID` (NUMBER) **NOT NULL** – Unique ID to identify the voucher.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – The Resv_name_ID this voucher detail belongs to.
- `VOUCHER_DATE` (DATE) **NOT NULL** – Voucher Valid Date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `VALID_UNTIL_DATE` (DATE) – The date until the voucher is valid.
- `VALIDITY` (VARCHAR2) – Identifies the validity of the voucher. Possible values: EOD (next day's End of Day) / CO (until Check Out).
- `MAX_VOUCHERS_PER_CHECK` (NUMBER) – Maximum number of vouchers that can be applied to a single check.
- `INACTIVE_DATE` (DATE) – Date when this Voucher expired / inactivated. This Voucher can no longer be used once this date is populated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.VOUCHERS_LOG.RESORT **constraint** OPERA.VOUCHERS_DETAILS.RESORT (confidence 0.9)
- OPERA.VOUCHERS_LOG.VOUCHER_NO **constraint** OPERA.VOUCHERS_DETAILS.VOUCHER_NO (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.RESORT **constraint** OPERA.VOUCHERS_HEADER.RESORT (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.VOUCHER_ID **constraint** OPERA.VOUCHERS_HEADER.VOUCHER_ID (confidence 0.9)
- OPERA.VOUCHERS_DETAILS.RESV_NAME_ID **constraint** OPERA.VOUCHERS_HEADER.RESV_NAME_ID (confidence 0.9)