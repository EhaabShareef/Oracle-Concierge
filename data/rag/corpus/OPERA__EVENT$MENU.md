# OPERA.EVENT$MENU

## Columns
- `EVENT_MENU_ID` (NUMBER) **NOT NULL** – EVENT_MENU_SEQNO
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PKG_ID` (NUMBER) – Package ID
- `NAME` (VARCHAR2) – Menu Name
- `DESCRIPTION` (VARCHAR2) – Menu Description
- `BEVERAGE_CLASS` (VARCHAR2) – B=Beverage, F=Food
- `PRICE` (NUMBER) – Sales Price
- `RESTRICTION` (VARCHAR2) – Menu Restrictions
- `SERVING` (VARCHAR2) – PP=Per Person, PT=Per Table
- `SERVING_START` (DATE) – Serving Start Time
- `SERVING_END` (DATE) – Serving End Time
- `CONSUMPTION_YN` (VARCHAR2) – Menu is consumption based
- `EXPECTED_NUMBER` (NUMBER) – Expected Number of Menus
- `GUARANTEED_NUMBER` (NUMBER) – Guaranteed Number of Menus by the client
- `SET_NUMBER` (NUMBER) – Number of Set Menus
- `ACTUAL_NUMBER` (NUMBER) – Actual Number of Menus served
- `ACTUAL_COVERS` (NUMBER) – Actual Number of Covers
- `BILLED_NUMBER` (NUMBER) – Billed Number of Menus
- `COMPLIMENTARY_NUMBER` (NUMBER) – Complimentary Number of Menus
- `TICKETS` (VARCHAR2) – Ticket/Voucher Instructions
- `GRATUITY_YN` (VARCHAR2) – Gratuity is included
- `MULTI_CHOICE_YN` (VARCHAR2) – Indicates a Multichoice Menu
- `ORDER_BY` (NUMBER) – Sorting Order
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `MENU_RESORT` (VARCHAR2)
- `SERVING_START_TRUNC` (DATE) – Date Component of Serving Start Date/Time.
- `PKG_EXP_NUMBER` (NUMBER) – Expected number of menus booked via package.
- `PKG_GUA_NUMBER` (NUMBER) – Guaranteed number of menus booked via package.
- `PKG_ACT_NUMBER` (NUMBER) – Actual number of menus booked via package.
- `PKG_BILLED_NUMBER` (NUMBER) – Billed number of menus booked via package.
- `DISCOUNT` (NUMBER) – Overall menu discount percentage.
- `PERSONS_PER_TABLE` (NUMBER) – Number of person per table used to calculate the serving

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$MENU_DETAILS.EVENT_MENU_ID **constraint** OPERA.EVENT$MENU.EVENT_MENU_ID (confidence 0.9)
- OPERA.EVENT$MENU_DETAILS.EVENT_ID **constraint** OPERA.EVENT$MENU.EVENT_ID (confidence 0.9)
- OPERA.EVENT$MENU_REVENUE.EVENT_ID **constraint** OPERA.EVENT$MENU.EVENT_ID (confidence 0.9)
- OPERA.EVENT$MENU_REVENUE.EVENT_MENU_ID **constraint** OPERA.EVENT$MENU.EVENT_MENU_ID (confidence 0.9)
- OPERA.EVENT$MENU.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)