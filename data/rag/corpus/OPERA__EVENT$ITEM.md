# OPERA.EVENT$ITEM

## Columns
- `EVENT_ITEM_ID` (NUMBER) **NOT NULL** – EVENT_ITEM_SEQNO
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `ITEM_ID` (NUMBER) – Item ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PKG_ID` (NUMBER) – Package ID
- `EVENT_ITEMG_ID` (NUMBER) – Event Itemgroup ID
- `ITMG_ID` (NUMBER) – Itemgroup ID
- `ORDER_BY` (NUMBER) – Display Order
- `CUSTOM_YN` (VARCHAR2) – Custom Item
- `NAME` (VARCHAR2) – Item Name
- `BILLED_QUANTITY` (NUMBER) – Billed Quantity
- `ACTUAL_QUANTITY` (NUMBER) – Actual Quantity
- `ACT_INT_QUANTITY` (NUMBER) – Actual Internal Quantity
- `ACT_EXT_QUANTITY` (NUMBER) – Actual External Quantity
- `INT_QUANTITY` (NUMBER) – Internal Quantity booked
- `INT_COST` (NUMBER) – Internal Cost
- `EXT_QUANTITY` (NUMBER) – External Quantity booked
- `EXT_COST` (NUMBER) – External cost
- `ACT_INT_COST` (NUMBER) – Actual Internal cost
- `ACT_EXT_COST` (NUMBER) – Actual external Cost
- `VENDOR_ID` (NUMBER) – Vendor ID
- `HOURLY_YN` (VARCHAR2) – Item cost is based on hourly rate
- `PRICE` (NUMBER) – Item Sales Price
- `PRICE_CODE` (VARCHAR2) – Item Pricecode
- `DISCOUNT` (NUMBER) – Discount Percentage
- `START_TIME` (DATE) – Item StartTime of reservation
- `END_TIME` (DATE) – Item Endtime of reservation
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `EXPECTED_REVENUE` (NUMBER) – Expected Revenue
- `ACTUAL_REVENUE` (NUMBER) – Actual Revenue
- `ORDER_EXTERNAL_YN` (VARCHAR2) – Item is external
- `ITMA_NAME` (VARCHAR2) – Item Attribute Name
- `SETUP_TIME` (NUMBER) – Time requiered to setup Item
- `SETDOWN_TIME` (NUMBER) – Time required to setdown Item
- `ARTICLE_NUMBER` (VARCHAR2) – Internal Article Number
- `SHOWBEO_YN` (VARCHAR2) – Display Item on BEO
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `ITEM_RESORT` (VARCHAR2)
- `ITMA_ID` (NUMBER)
- `ITEMRATE_ID` (NUMBER)
- `ITMC_ID` (NUMBER) – Item Class ID
- `QUANTITY` (NUMBER) – Booked Quantity
- `GUARANTEED_QUANTITY` (NUMBER) – Guaranteed Quantity by client
- `DESCRIPTION` (VARCHAR2) – Item Description
- `GUARANTEED_REVENUE` (NUMBER) – Guaranteed Revenue
- `DISCOUNTABLE_YN` (VARCHAR2) – Specifies if a discount is allowed for this item.  Depends on discountable_yn flag in GEM$ITEM.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEM_DEPARTMENT.EVENT_ITEM_ID **constraint** OPERA.EVENT$ITEM.EVENT_ITEM_ID (confidence 0.9)
- OPERA.EVENT$ITEM.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)
- OPERA.EVENT$ITEM.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.EVENT$ITEM.EVENT_ITEMG_ID **constraint** OPERA.EVENT$ITEMGROUP.EVENT_ITEMG_ID (confidence 0.9)