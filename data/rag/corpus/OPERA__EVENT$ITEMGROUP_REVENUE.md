# OPERA.EVENT$ITEMGROUP_REVENUE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID.
- `EVENT_ITEMG_ID` (NUMBER) **NOT NULL**
- `CUSTOM_YN` (VARCHAR2) – Custom Revenue Type - not in use.
- `ITEM_COST` (NUMBER) – Calculated total item cost for the group.
- `ITEM_PRICE` (NUMBER) – Calculated total item price for the group.
- `REVENUE_SPLIT` (NUMBER) – Revenue contribution by revenue type.
- `DISCOUNT` (NUMBER) – Discount percentage by revenue type.  - not in use.
- `REV_GROUP` (VARCHAR2) **NOT NULL** – Revenue Group.
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type.
- `ORDER_BY` (NUMBER) – Revenue Type Display Sequence.
- `ITEMGROUP_ID` (NUMBER) – Link to Item group ID in GEM$ITEMGROUP table.
- `HOURLY_YN` (VARCHAR2) – Revenue Calculation is based on hourly rate.
- `EVENT_START` (DATE) **NOT NULL** – Event Start Date.
- `EVENT_END` (DATE) **NOT NULL** – Event End Date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `EVENT_ACTUAL` (NUMBER) – Actual attendees from GEM$EVENT table.
- `EVENT_EXPECTED` (NUMBER) – Expected attendees from GEM$EVENT table.
- `EVENT_GUARANTEED` (NUMBER) – Guaranteed attendees from GEM$EVENT table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEMGROUP_REVENUE.EVENT_ITEMG_ID **constraint** OPERA.EVENT$ITEMGROUP.EVENT_ITEMG_ID (confidence 0.9)