# OPERA.MARKET_GROUPS_TEMPLATE

## Columns
- `MARKET_GROUP` (VARCHAR2) **NOT NULL** – Market group code
- `DESCRIPTION` (VARCHAR2) – Description of the market group
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code for the record.
- `SC_ORDERBY` (NUMBER) – Display Sequence used in OPERA S&C.
- `RANKING` (NUMBER) – Rank of the Market Group used for Room Assignment Optimization.
- `AUTOUPGRADE_YN` (VARCHAR2) – Defines if this Market Group is eligible for auto upgrade of room types.

## Synonyms
- opera (weight 4.789999999999991)