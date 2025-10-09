# OPERA.MEMBER_CARD_FEE_CODES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Type of the Membership.
- `FEE_CODE` (VARCHAR2) **NOT NULL** – Key to identify fee.
- `FEE_LABEL` (VARCHAR2) **NOT NULL** – Label for the fee code.
- `DESCRIPTION` (VARCHAR2) – Description of the fee.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)