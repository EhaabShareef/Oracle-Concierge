# OPERA.RECENT_MODULES

## Columns
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Name of the module like BOOKING, EVENT.
- `ACCESS_DATE` (DATE) **NOT NULL** – Date of last access.
- `MODULE_OPEN_INFO` (VARCHAR2) – The info required to open the main edit form.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `MODULE_VIEW_INFO` (VARCHAR2) – The info required for viewing in the main menu.

## Synonyms
- opera (weight 4.789999999999991)