# OPERA.EVENT$CHANGELOG

## Columns
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `EV_NAME` (VARCHAR2) – Event Name
- `RESOURCE_TYPE` (VARCHAR2) – Resource Type which is logging. Possible Values are SPACE, MENU, MENUITEM, ITEM, ATTENDEE and EVENT.
- `RESOURCE_ID` (NUMBER) – Menu, Item, Menu Item Resource ID
- `RESOURCE_NAME` (VARCHAR2) – Resource Name
- `ACTION` (VARCHAR2) – DML activity on the Table.  Possible values are NEW, DELETE and UPDATE.
- `BY_USER` (NUMBER) – The user who performed the action.
- `BY_DATE` (DATE) – Date when ACTION performed.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client
- `CHANGE_ID` (NUMBER) **NOT NULL** – EVENT_CHANGELOG_SEQNO
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MENU_ID` (NUMBER) – Menu ID.  Will be entered when menu item is handled.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$CHANGELOG_DETAILS.CHANGE_ID **constraint** OPERA.EVENT$CHANGELOG.CHANGE_ID (confidence 0.9)