# OPERA.MEMBERSHIP_MARKET_GROUPS

## Columns
- `MEM_MARKET_GROUP` (VARCHAR2) **NOT NULL** – Primary key
- `DESCRIPTION` (VARCHAR2) – Description of market group
- `INCLUDE_EXCLUDE` (VARCHAR2) **NOT NULL** – Not used
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `ORDER_BY` (NUMBER) – Display sequence
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_MARKET_GROUP_CODES.MEM_MARKET_GROUP **constraint** OPERA.MEMBERSHIP_MARKET_GROUPS.MEM_MARKET_GROUP (confidence 0.9)
- OPERA.MEMBERSHIP_MARKET_GROUP_CODES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_MARKET_GROUPS.CHAIN_CODE (confidence 0.9)