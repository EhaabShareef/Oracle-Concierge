# OPERA.MEMBERSHIP_REVENUE_TYPES

## Columns
- `MEMBERSHIP_REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Types defined for OIS memberships.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the rate group.
- `LABEL` (VARCHAR2) **NOT NULL** – Displayed label of the Revenue type.
- `FREQUENT_FLYER_POINTS` (VARCHAR2) – Indicates if the Revenue Type is valid for calculating Frequent Flyer Points.
- `TIER_POINTS` (VARCHAR2) – Indicates if the Revenue Type is valid for calculating Tier Points.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ORDER_BY` (NUMBER) – Display sequence.
- `EXPORT_BUCKET_CODE` (VARCHAR2) – This column maps the revenue bucket code also know as arrangement  code on trx$_code_arrangement table.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_POINTS` (VARCHAR2) – Indicates if the Revenue Type is valid for calculating Membership Points.

## Synonyms
- opera (weight 4.789999999999991)