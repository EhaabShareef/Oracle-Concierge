# OPERA.EVENT$MENU_REVENUE

## Columns
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `EVENT_MENU_ID` (NUMBER) **NOT NULL** – Event Menu ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `ORDER_BY` (NUMBER) – Sorting Order
- `REVENUE_SPLIT` (NUMBER) – Split Revenue between Revenue Types
- `ITEM_PRICE` (NUMBER) – Item Price
- `ITEM_COST` (NUMBER) – Item Cost
- `EXPECTED_PRICE` (NUMBER) – Expected Price
- `EXPECTED_NUMBER` (NUMBER) – Expected Number
- `EXPECTED_COST` (NUMBER) – Expected Cost
- `GUARANTEED_NUMBER` (NUMBER) – Guaranteed Number
- `GUARANTEED_PRICE` (NUMBER) – Guaranteed Price
- `GUARANTEED_COST` (NUMBER) – Guaranteed Cost
- `ACTUAL_NUMBER` (NUMBER) – Actual Number
- `ACTUAL_PRICE` (NUMBER) – Actual Price
- `ACTUAL_COST` (NUMBER) – Actual Cost
- `BILLED_NUMBER` (NUMBER) – Billed Number
- `BILLED_PRICE` (NUMBER) – Billed Price
- `BILLED_COST` (NUMBER) – Billed Cost
- `EXP_EXTRA_REVENUE` (NUMBER) – Expected Extra Revenue
- `GUA_EXTRA_REVENUE` (NUMBER) – Guaranteed Extra Revenue
- `ACT_EXTRA_REVENUE` (NUMBER) – Actual Extra Revenue
- `BILLED_EXTRA_REVENUE` (NUMBER) – Billed Extra Revenue
- `EXP_EXTRA_COST` (NUMBER) – Expected Extra Cost
- `GUA_EXTRA_COST` (NUMBER) – Guaranteed Extra Cost
- `ACT_EXTRA_COST` (NUMBER) – Actual Extra Cost
- `BILLED_EXTRA_COST` (NUMBER) – Billed Extra Cost
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `DISCOUNT` (NUMBER) – Menu discount percentage.
- `CUSTOM_YN` (VARCHAR2) **NOT NULL** – Custom Revenue, manually added
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `COMPLIMENTARY_NUMBER` (NUMBER) – Complimentary Number

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$MENU_REVENUE.EVENT_ID **constraint** OPERA.EVENT$MENU.EVENT_ID (confidence 0.9)
- OPERA.EVENT$MENU_REVENUE.EVENT_MENU_ID **constraint** OPERA.EVENT$MENU.EVENT_MENU_ID (confidence 0.9)