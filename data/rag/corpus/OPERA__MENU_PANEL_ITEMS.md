# OPERA.MENU_PANEL_ITEMS

## Columns
- `MENU_NAME` (VARCHAR2) **NOT NULL** – Menu Name used for translation.
- `MENU_MODULE` (VARCHAR2) – Menu code used to call the appropriate form. Reserved word MENU is used to create sub menus.
- `PARENT_MENU_NAME` (VARCHAR2) – Parent menu name.
- `HIDE_YN` (VARCHAR2) – Hide the menu on the panel?
- `TOGGLE_MENU_MODULE` (VARCHAR2) – Menu Code used to call the appropriate form for toggle menu type
- `TOGGLE_MENU_NAME` (VARCHAR2) – Menu name used to call the appropriate form for toggle menu type
- `TOGGLE_CHECK_ROUTINE` (VARCHAR2) – Routine need to be verified before toggling the menu name
- `RESV_YN` (VARCHAR2) – Indicates if this menu item depends on the reservation.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `APPLICATION_NAME` (VARCHAR2) **NOT NULL** – The Menu Application name.
- `PANEL_NAME` (VARCHAR2) **NOT NULL** – Panel Name for the menu application.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `MENU_SEQUENCE` (NUMBER) – Display sequence in which this menu item shows up in the menu panel.

## Synonyms
- opera (weight 4.789999999999991)