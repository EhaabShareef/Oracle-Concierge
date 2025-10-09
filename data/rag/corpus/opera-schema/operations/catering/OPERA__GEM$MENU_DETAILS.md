# OPERA.GEM$MENU_DETAILS

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MIT_ID` (NUMBER) **NOT NULL** – Menu Item ID
- `COURSE` (NUMBER) – Menu Course
- `COURSE_ORDER` (NUMBER) – Menu Course Order
- `SERVING` (NUMBER) – Serving Size
- `DEMAND_FACTOR` (NUMBER) – Demand Factor
- `SHOWBEO_YN` (VARCHAR2) – Show on BEO ?
- `INCLUDED_YN` (VARCHAR2) – Included in Menu Price
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CREATION_SEQ` (NUMBER) – Menu item creation sequence
- `CONSUMPTION_YN` (VARCHAR2) – Indicates if the menu item is consumption based.
- `MANDATORY_YN` (VARCHAR2) – Identifies if this menu item is mandatory on a multi-choice menu.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU_DETAILS.RESORT **constraint** OPERA.GEM$MENUITEM.RESORT (confidence 0.9)
- OPERA.GEM$MENU_DETAILS.MIT_ID **constraint** OPERA.GEM$MENUITEM.MIT_ID (confidence 0.9)
- OPERA.GEM$MENU_DETAILS.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)