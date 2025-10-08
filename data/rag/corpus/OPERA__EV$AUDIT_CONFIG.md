# OPERA.EV$AUDIT_CONFIG

## Columns
- `TABLENAME` (VARCHAR2) **NOT NULL** – logging table name. Possible values are EVENT$ITEM,  EVENT$ITEM_DEPARTMENT,EVENT$MENU, EVENT$MENU_DETAILS, EVENT$RESERVATION, GEM$EVENT
- `FIELDNAME` (VARCHAR2) **NOT NULL** – Column name from the tables, listed in TABLENAME column, which will be in logging mode.
- `INSERT_YN` (VARCHAR2) – INSERT is logging or not
- `UPDATE_YN` (VARCHAR2) – UPDATE is logging or not.
- `DELETE_YN` (VARCHAR2) – DELETE is logging or not
- `RESOURCE_TYPE` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)