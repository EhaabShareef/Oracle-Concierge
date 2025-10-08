# OPERA.EVENT$ITEMGROUP

## Columns
- `EVENT_ITEMG_ID` (NUMBER) **NOT NULL** – EVENT_ITEMGROUP_SEQNO
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `ITMG_ID` (NUMBER) **NOT NULL** – Item Group ID
- `ITMG_NAME` (VARCHAR2) – Item Group Name
- `HOURLY_YN` (VARCHAR2) – Charged on hourly basis
- `PRICE` (NUMBER) – Sales Price
- `PRICE_CODE` (VARCHAR2) – Price Code
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `DISCOUNT` (NUMBER) – Discount Percentage for the Item Group.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEMGROUP.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.EVENT$ITEM.EVENT_ITEMG_ID **constraint** OPERA.EVENT$ITEMGROUP.EVENT_ITEMG_ID (confidence 0.9)
- OPERA.EVENT$ITEMGROUP_REVENUE.EVENT_ITEMG_ID **constraint** OPERA.EVENT$ITEMGROUP.EVENT_ITEMG_ID (confidence 0.9)