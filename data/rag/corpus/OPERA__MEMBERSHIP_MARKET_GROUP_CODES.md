# OPERA.MEMBERSHIP_MARKET_GROUP_CODES

## Columns
- `MEM_MARKET_GROUP` (VARCHAR2) **NOT NULL** – Membership market group
- `MARKET_CODE` (VARCHAR2) **NOT NULL** – Membership market code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_MARKET_GROUP_CODES.MEM_MARKET_GROUP **constraint** OPERA.MEMBERSHIP_MARKET_GROUPS.MEM_MARKET_GROUP (confidence 0.9)
- OPERA.MEMBERSHIP_MARKET_GROUP_CODES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_MARKET_GROUPS.CHAIN_CODE (confidence 0.9)