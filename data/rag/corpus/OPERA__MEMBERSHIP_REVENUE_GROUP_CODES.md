# OPERA.MEMBERSHIP_REVENUE_GROUP_CODES

## Columns
- `MEM_REVENUE_GROUP` (VARCHAR2) **NOT NULL** – Membership rate group.
- `MEMBERSHIP_REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Rate code associated with the rate group.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)