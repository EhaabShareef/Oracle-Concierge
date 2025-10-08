# OPERA.MEMBER_CARD_FEE_AMOUNTS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Type of the Membership.
- `MEMBERSHIP_LEVEL` (VARCHAR2) **NOT NULL** –  Level of this Membership Type.
- `FEE_CODE` (VARCHAR2) **NOT NULL** – Key to identify fee.
- `FEE_AMOUNT` (NUMBER) **NOT NULL** – Amount of fee to be charged in central currency.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)