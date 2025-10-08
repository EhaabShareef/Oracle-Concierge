# OPERA.UPSELL_RULE_MEMBSHP_TYPES

## Columns
- `UPSELL_RULE_ID` (NUMBER) **NOT NULL** – Internal upsell rule id
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Referenced membership type
- `INSERT_USER` (NUMBER) – The user who created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user who modified the record
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `MEMBERSHIP_LEVEL` (VARCHAR2) **NOT NULL** – Membership Level within the type
- `UPDATE_DATE` (DATE) – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)