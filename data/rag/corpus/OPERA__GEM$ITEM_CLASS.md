# OPERA.GEM$ITEM_CLASS

## Columns
- `ITEMCLASS_ID` (NUMBER) **NOT NULL** – ITEMCLASS_SEQNO
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DESCRIPTION` (VARCHAR2) – Item Class Description
- `ICON_NAME` (VARCHAR2) – ICON Graphic to be shown in TreeView
- `ORDER_BY` (NUMBER) – Sorting Order
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `USED_IN_APP` (VARCHAR2) – Limits the item class availability across applications.
- `DISCOUNTABLE_YN` (VARCHAR2) – Specifies if a discount is allowed on this item class.
- `ITEMCLASS_CODE` (VARCHAR2) – Item Class Code.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMC_TRANSLATION.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)
- OPERA.ITEMC$EVTYPE.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)
- OPERA.GEM$ITEM.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)
- OPERA.GEM$ITEMC_DEPARTMENT.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)