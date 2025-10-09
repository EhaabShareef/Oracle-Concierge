# OPERA.GEM$MENUITEM

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MIT_ID` (NUMBER) **NOT NULL** – Menu Item ID
- `MENU_CLASS_ID` (NUMBER) **NOT NULL** – Menu Class ID
- `NAME1` (VARCHAR2) – Menu Item Name 1
- `NAME2` (VARCHAR2) – Menu Item Name 2
- `NAME3` (VARCHAR2) – Menu Item Name 3
- `DESCRIPTION` (VARCHAR2) – Menu Item Description
- `RESTRICTIONS` (VARCHAR2) – Menu Item Restrictions
- `ORIGIN_1` (VARCHAR2) – Menu Item Origin 1
- `ORIGIN_2` (VARCHAR2) – Menu Item Origin 2
- `ORIGIN_3` (VARCHAR2) – Menu Item Origin 3
- `BEVERAGE` (VARCHAR2) – B=Beverage, F=Food
- `YEAR` (NUMBER) – Year used for Wines, etc.
- `SALES_PRICE` (NUMBER) – Sales Price
- `COST` (NUMBER) – Menu Item Cost
- `PORTION` (VARCHAR2) – Portion Description
- `CONTAINER_ID` (NUMBER) – Container ID
- `CONTAINER_CODE` (VARCHAR2) – Container Code
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `SHOWBEO_YN` (VARCHAR2) – Show on BEO ?
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CONSUMPTION_YN` (VARCHAR2) – Indicates if the menu item is consumption based.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `LAST_BOOKED` (DATE) – The last date this menu item is added to a Catering Event.
- `SERVING` (NUMBER) – Serving Size
- `ARTICLE_NUMBER` (VARCHAR2) – Internal Article Number
- `CONTAINER` (VARCHAR2) – Container Description
- `INCLUDED_YN` (VARCHAR2) – Menu Item included in Menus
- `NUTRITION_INFO_URL` (VARCHAR2) – A context based URL, which provides the Nutritional Information for this Menu Item.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENUITEM.CONTAINER_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)
- OPERA.GEM$MENUITEM.MENU_CLASS_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)
- OPERA.GEM$MENUITEM_VENDOR.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEM_VENDOR.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.GEM$MENUITEM_DEPARTMENT.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.GEM$MENUITEM_DEPARTMENT.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEM_TRANSLATION.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEM_TRANSLATION.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.GEM$MENU_DETAILS.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENU_DETAILS.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.MIT$EVTYPE.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.MIT$EVTYPE.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)