# OPERA.GEM$MENU_REVENUE

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `ORDER_BY` (NUMBER) – Sorting order
- `ITEM_COST` (NUMBER) – Item Cost
- `ITEM_PRICE` (NUMBER) – Item Price
- `DEMAND_COST` (NUMBER) – Cost based on Demand Factor
- `DEMAND_PRICE` (NUMBER) – Price based on Demand Factor
- `REVENUE_SPLIT` (NUMBER) – Revenue Split
- `CUSTOM_YN` (VARCHAR2) – Custom Revenue Type
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU_REVENUE.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)