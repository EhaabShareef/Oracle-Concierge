# OPERA.MEMBERSHIP_RATE_GRP_CATEGORIES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `MEM_RATE_GROUP` (VARCHAR2) **NOT NULL** – Membership rate group.
- `RATE_CATEGORY` (VARCHAR2) **NOT NULL** – Rate Category associated with the rate group.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_RATE_GRP_CATEGORIES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_RATE_GRP_CATEGORIES.MEM_RATE_GROUP **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.MEM_RATE_GROUP (confidence 0.9)