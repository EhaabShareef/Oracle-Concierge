# OPERA.REP_MANAGER_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_NAME` (VARCHAR2) **NOT NULL** – Item Name
- `MODULE_ID` (NUMBER) **NOT NULL** – Module id from the app_modules table
- `DEFAULT_PRINT_SEQUENCE` (NUMBER) **NOT NULL** – While printing the sequence of the items
- `PRINT_SEQUENCE` (NUMBER) – Print sequence defined by the user
- `PRINT_LINE_AFTER_YN` (VARCHAR2) – Print line after item
- `BLANK_ROWS_AFTER` (NUMBER) – Number of blank rows after current item
- `ACTIVE_YN` (VARCHAR2) – Is the item active or not
- `AMOUNT_FORMAT_TYPE` (VARCHAR2) – Format for the item
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UDF_ITEM_YN` (VARCHAR2) – Indicates if this is a user defined item.
- `UDF_TYPE` (VARCHAR2) – Type of user defined item.
- `UDF_DESCRIPTION` (VARCHAR2) – Description of user defined item.
- `UDF_INCL_DAY_USE_YN` (VARCHAR2) – Include day-use reservations in calculation of Rooms Occupied.
- `UDF_INCL_NO_SHOW_YN` (VARCHAR2) – Include no-show reservations in calculation of Rooms Occupied.
- `UDF_EXCL_HOUSE_YN` (VARCHAR2) – Exclude house-use reservations from calculation of Rooms Occupied.
- `EXP_MAPPING_YN` (VARCHAR2) – Include this item in the export mapping of statistics codes.
- `UDF_EXCL_OOO_YN` (VARCHAR2) – Exclude out-of-order rooms from calculation of Total Rooms in Hotel.
- `UDF_EXCL_OOS_YN` (VARCHAR2) – Exclude out-of-service rooms from calculation of Total Rooms in Hotel.
- `UDF_EXCL_COMP_YN` (VARCHAR2) – Exclude complimentory reservations from calculation of Rooms Occupied.
- `REP_MGR_CORRESPONDING_COLUMN` (VARCHAR2) – For those columns that are directly taken from REP_MANAGER table this will contain the column name from REP_MANAGER. Used for export.

## Synonyms
- opera (weight 4.789999999999991)