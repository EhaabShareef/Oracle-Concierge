# OPERA.BKTEMP_ROOM_RESV_TYP_TAB

## Columns
- `KEYNUMBER` (NUMBER) – Internal id.
- `SUMMARY_TYPE` (VARCHAR2) – Type of query.
- `CHAIN` (VARCHAR2) – Chain code of the property.
- `RESORT` (VARCHAR2) – Property Code.
- `PMS_STATUS` (VARCHAR2) – External system reservation status.
- `PMS_START_TIME` (DATE) – Begin Date.
- `PMS_NUMBER_OF_TIME_UNITS` (NUMBER) – Number of days.
- `PMS_PMS_ID` (VARCHAR2) – External system reservation id.
- `PMS_CRS_ID` (VARCHAR2) – ORS reservation id in external system.
- `PMS_ROOM_TYPE` (VARCHAR2) – External system room type label.
- `PMS_NUMBER_OF_ROOMS` (NUMBER) – Number of rooms.
- `CRS_STATUS` (VARCHAR2) – ORS reservation status.
- `CRS_TIME_UNIT_TYPE` (VARCHAR2) – Unit of time. Presently set for 'DAY' only.
- `CRS_START_TIME` (DATE) – Begin Date.
- `CRS_NUMBER_OF_TIME_UNITS` (NUMBER) – Number of days.
- `CRS_PMS_ID` (VARCHAR2) – External system reservation id in ORS.
- `CRS_CRS_ID` (VARCHAR2) – ORS reservation id.
- `CRS_ROOM_TYPE` (VARCHAR2) – Room type.
- `CRS_NUMBER_OF_ROOMS` (NUMBER) – Number of rooms.
- `ROOM_TYPE_SHORT_DESC` (VARCHAR2) – Room type label.
- `REQUEST_ID` (NUMBER) – Internal id.
- `CRS_SHARE_NO` (VARCHAR2) – ORS Share No.
- `CRS_DEDUCT_INVENTORY` (VARCHAR2) – Indicates if the inventory is deduct or not.
- `PMS_TIME_UNIT_TYPE` (VARCHAR2) – Unit of time. Presently set for 'DAY' only.

## Synonyms
- opera (weight 4.789999999999991)