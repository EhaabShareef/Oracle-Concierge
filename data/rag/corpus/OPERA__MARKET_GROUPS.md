# OPERA.MARKET_GROUPS

## Columns
- `MARKET_GROUP` (VARCHAR2) **NOT NULL** – Market group code
- `DESCRIPTION` (VARCHAR2) – Description of the market group
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SC_ORDERBY` (NUMBER) – Display Sequence used in OPERA S&C.
- `AUTOUPGRADE_YN` (VARCHAR2) – Defines whether this Market Group is eligible for auto upgrade of room types in the Room Assignment Optimization.
- `RANKING` (NUMBER) – Rank of the Market Group used for Room Assignment Optimization.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT$_MARKETS.RESORT **constraint** OPERA.MARKET_GROUPS.RESORT (confidence 0.9)
- OPERA.RESORT$_MARKETS.PARENT_MARKET_CODE **constraint** OPERA.MARKET_GROUPS.MARKET_GROUP (confidence 0.9)