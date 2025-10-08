# OPERA.OPERA_VOUCHER_BENEFIT_DTL

## Columns
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) **NOT NULL** – Identifier for a voucher benefit.
- `BENEFIT_BASED_ON` (VARCHAR2) **NOT NULL** – Type of benefit offered to the guest.
- `NO_OF_UNITS` (NUMBER) – Number of units of the benefits.
- `RATE_CODE` (VARCHAR2) – Rate code offered to the guest.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `APPLY_SEQ` (NUMBER) – Sequence in which to apply the benefit.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user ID who created the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user ID who updated the record.
- `VOUCHER_BENEFIT_DTL_CODE` (VARCHAR2) **NOT NULL** – Identifier for a voucher benefit.

## Synonyms
- opera (weight 4.789999999999991)