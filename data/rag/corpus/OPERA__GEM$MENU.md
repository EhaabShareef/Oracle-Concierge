# OPERA.GEM$MENU

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `MENC_ID` (NUMBER) **NOT NULL** – Menu Class ID
- `NAME` (VARCHAR2) – Menu Name
- `DESCRIPTION` (VARCHAR2) – Menu Description
- `BEVERAGE_CLASS` (VARCHAR2) – B= Beverage, F=Food
- `PRICE` (NUMBER) – Menu Price
- `RESTRICTION` (VARCHAR2) – Menu Restrictions
- `SERVING_ID` (NUMBER) – Serving ID
- `SERVING_CODE` (VARCHAR2) – PP=Per Person, PT=Per Table
- `SERVING` (VARCHAR2) – Serving Description
- `PERSONS_PER_TABLE` (NUMBER) – Persons per Table
- `CONSUMPTION_YN` (VARCHAR2) – Menu is on consumption base
- `MULTI_CHOICE_YN` (VARCHAR2) – Indicates a Multichoice Menu
- `ARTICLE_NUMBER` (VARCHAR2) – Internal Article Number
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was deleted.
- `SELL_DATE_END` (DATE) – End Date until this menu can be sold. Controlled by Business date.
- `BOOK_DATE_START` (DATE) – Start Date when this menu can be booked. Controlled by Event date.
- `BOOK_DATE_END` (DATE) – End Date when this menu can be booked. Controlled by Event date.
- `INACTIVE_YN` (VARCHAR2) – Indicates if Menu is inactive.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `SELL_DATE_START` (DATE) – Start Date when this menu can be sold. Controlled by Business date.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU.MENC_ID **constraint** OPERA.GEM$MENU_CLASS.MENC_ID (confidence 0.9)
- OPERA.GEM$MENU.SERVING_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)
- OPERA.GEM$MENU_COURSE_DETAILS.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)
- OPERA.GEM$MENU_REVENUE.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)
- OPERA.MENU$EVTYPE.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)
- OPERA.GEM$MENU_TRANSLATION.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)
- OPERA.GEM$MENU_COURSE_TRANSLATION.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)
- OPERA.GEM$MENU_DETAILS.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)