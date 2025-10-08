# OPERA.TEMP_MENU_DETAILS

## Columns
- `APPLICATION_NAME` (VARCHAR2) – The Menu Application name.
- `PANEL_NAME` (VARCHAR2) – The Menu Panel name.
- `PANEL_TITLE` (VARCHAR2) – The Menu Panel title.
- `MENU_MODULE` (VARCHAR2) – Menu code used to call the appropriate form. Reserved word MENU is used to create sub menus.
- `MENU_NAME` (VARCHAR2) – Menu Name used for translation.
- `MENU_ITEM` (VARCHAR2) – Display sequence in which this menu item shows up in the menu panel.
- `MENU_SEQUENCE` (NUMBER)
- `SUB_MENU_LINK` (VARCHAR2) – Sub Menu Link
- `TOGGLE_MENU_MODULE` (VARCHAR2) – Menu Code used to call the appropriate form for toggle menu type
- `TOGGLE_MENU_NAME` (VARCHAR2) – Menu name used to call the appropriate form for toggle menu type
- `TOGGLE_CHECK_ROUTINE` (VARCHAR2) – Routine need to be verified before toggling the menu name
- `MENU_STATUS` (VARCHAR2) – Status of the menu item: [E]nable, [D]isable, [I]nvisible
- `RESV_YN` (VARCHAR2) – Indicates if this menu item depends on the reservation.

## Synonyms
- opera (weight 4.789999999999991)