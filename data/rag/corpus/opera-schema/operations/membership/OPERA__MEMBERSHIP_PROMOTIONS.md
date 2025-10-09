# OPERA.MEMBERSHIP_PROMOTIONS

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Internal id of the member.
- `PROMOTION_CODE` (VARCHAR2) **NOT NULL** – Promotion code member is enrolled in.
- `ENROLLMENT_DATE` (DATE) **NOT NULL** – Enrollment Date.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `INACTIVE_DATE` (DATE) – Inactive date.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `ISSUE_TYPE` (VARCHAR2) – Type of process issueing the certificate. Valid values are Assigned (A),Opt In (O) and Purchased (P).

## Synonyms
- opera (weight 4.789999999999991)