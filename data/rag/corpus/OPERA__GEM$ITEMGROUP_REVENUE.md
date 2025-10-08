# OPERA.GEM$ITEMGROUP_REVENUE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ITEMGROUP_ID` (NUMBER) **NOT NULL** – Item group ID from GEM$ITEMGROUP table.
- `ITEM_COST` (NUMBER) – Total Item cost for all items in the group.
- `ITEM_PRICE` (NUMBER) – Total Item price for all items in the group.
- `REVENUE_SPLIT` (NUMBER) – Revenue contribution by revenue type.
- `REV_GROUP` (VARCHAR2) **NOT NULL** – Revenue Group.
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type.
- `CUSTOM_YN` (VARCHAR2) – Custom Revenue Type - not in use.
- `ORDER_BY` (NUMBER) – Revenue Type Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)