# OPERA.EVENT$MENU_DETAILS

## Columns
- `EMD_ID` (NUMBER) **NOT NULL** – Event menu sequence number
- `EVENT_MENU_ID` (NUMBER) **NOT NULL** – Event Menu ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `MENU_ID` (NUMBER) – Menu ID
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `MIT_ID` (NUMBER) – Menu Item ID
- `PKG_ID` (NUMBER) – Package ID
- `CUSTOM_YN` (VARCHAR2) – Custom MenuItem
- `INCLUDED_YN` (VARCHAR2) – Included in Price
- `COURSE` (NUMBER) – Menu Item Course
- `COURSE_ORDER` (NUMBER) – Menu Item Course Order
- `NAME1` (VARCHAR2) – Menu Item Name1
- `NAME2` (VARCHAR2) – Menu Item Name2
- `NAME3` (VARCHAR2) – Menu Item Name3
- `DESCRIPTION` (VARCHAR2) – Menu Item Description
- `BEVERAGE` (VARCHAR2) – B=Beverage, F=Food
- `ORIGIN_1` (VARCHAR2) – Menu Item Origin 1
- `ORIGIN_2` (VARCHAR2) – Menu Item Origin 2
- `ORIGIN_3` (VARCHAR2) – Menu Item Origin 3
- `YEAR` (NUMBER) – Year, used for Wines, etc
- `PRICE` (NUMBER) – Sales Price
- `COST` (NUMBER) – Menu Item Cost
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `EXPECTED_REVENUE` (NUMBER) – Expected Revenue
- `GUARANTEED_REVENUE` (NUMBER) – Guaranteed Revenue
- `ACTUAL_REVENUE` (NUMBER) – Actual Revenue
- `PORTION` (VARCHAR2) – MenuItem Portion
- `CONTAINER` (VARCHAR2) – Menu Item Container
- `DEMAND_FACTOR` (NUMBER) – Demand Factor
- `SERVING` (NUMBER) – Number of Servings per Item
- `RESTRICTIONS` (VARCHAR2) – Menu Item Restrictions
- `EXPECTED_NUMBER` (NUMBER) – Expected Number of Items
- `SET_NUMBER` (NUMBER) – Set Number of Items
- `ACTUAL_NUMBER` (NUMBER) – Actual Number of Items
- `BILLED_NUMBER` (NUMBER) – Billed Number of Items
- `ARTICLE_NUMBER` (VARCHAR2) – Internal Article Number
- `SHOWBEO_YN` (VARCHAR2) – Display Item on BEO
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `MENUITEM_RESORT` (VARCHAR2)
- `CONSUMPTION_YN` (VARCHAR2) – Indicates if the menu item is consumption based.
- `MANDATORY_YN` (VARCHAR2) – Identifies if this menu item is mandatory in multi-choice menus.
- `DISCOUNT_PERCENTAGE` (NUMBER) – Discount Percentage for a Menu Item.
- `ORDER_BY` (NUMBER) – The order to display the menu items, copied from configuration.
- `GUARANTEED_NUMBER` (NUMBER) – Guaranteed Number of Items

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$MENU_DETAILS.EVENT_MENU_ID **constraint** OPERA.EVENT$MENU.EVENT_MENU_ID (confidence 0.9)
- OPERA.EVENT$MENU_DETAILS.EVENT_ID **constraint** OPERA.EVENT$MENU.EVENT_ID (confidence 0.9)
- OPERA.EVENT$MENUITEM_DEPARTMENT.EMD_ID **constraint** OPERA.EVENT$MENU_DETAILS.EMD_ID (confidence 0.9)