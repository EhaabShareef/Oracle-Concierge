# OPERA.MEMBERSHIP_RATE_GROUPS

## Columns
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `ORDER_BY` (NUMBER) – Display sequence
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DESCRIPTION` (VARCHAR2) – Description of the rate group
- `INCLUDE_EXCLUDE` (VARCHAR2) **NOT NULL** – Not used
- `MEM_RATE_GROUP` (VARCHAR2) **NOT NULL** – Membership rate group
- `INSERT_USER` (NUMBER) – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_RATE_GRP_CATEGORIES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_RATE_GRP_CATEGORIES.MEM_RATE_GROUP **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.MEM_RATE_GROUP (confidence 0.9)
- OPERA.MEMBERSHIP_RATE_GROUP_CODES.MEM_RATE_GROUP **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.MEM_RATE_GROUP (confidence 0.9)
- OPERA.MEMBERSHIP_RATE_GROUP_CODES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_RATE_GROUPS.CHAIN_CODE (confidence 0.9)