# OPERA.GEM$MENUITEM_CLASS

## Columns
- `MIC_ID` (NUMBER) **NOT NULL** – Menu Class ID
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `MIC_NAME` (VARCHAR2) – Menu Item Class Name
- `BEVERAGE_CLASS` (VARCHAR2) – B=Beverage, F=Food
- `ICON_NAME` (VARCHAR2) – Icon Graphic display in TreeView
- `ORDER_BY` (NUMBER) – Sorting order
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENUITEMC_DEPARTMENT.MIC_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)
- OPERA.GEM$MENUITEM.MENU_CLASS_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)
- OPERA.MIC$EVTYPE.MIC_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)