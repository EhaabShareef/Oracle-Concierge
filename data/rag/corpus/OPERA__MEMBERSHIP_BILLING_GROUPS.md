# OPERA.MEMBERSHIP_BILLING_GROUPS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `BILLING_GROUP` (VARCHAR2) **NOT NULL** – Billing group code.
- `EXCHANGE_CODE` (VARCHAR2) **NOT NULL** – Link to membership_points_exch_rates.
- `BILLING_GROUP_LABEL` (VARCHAR2) – Text label for the billing group
- `ACCOUNT_TYPE` (VARCHAR2) – Flag with determine what is the type of account. Values are R for Property and O for others.
- `ACCOUNT_CODE` (VARCHAR2) – Code for the account in case of other type of account.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user id.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user id.

## Synonyms
- opera (weight 4.789999999999991)