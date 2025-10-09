# OPERA.BKTEMP_ALLOT_TYP

## Columns
- `KEYNUMBER` (NUMBER) – Internal ID.
- `SUMMARY_TYPE` (VARCHAR2) – Type of query.
- `CHAIN` (VARCHAR2) – Chain code of the property.
- `RESORT` (VARCHAR2) – Property Code.
- `PMS_ALLOTMENT_CODE` (VARCHAR2) – External system block code.
- `PMS_NUMBER_ALLOTTED` (NUMBER) – External system block.
- `PMS_NUMBER_PICKUP` (NUMBER) – External system block picked up.
- `CRS_ALLOTMENT_CODE` (VARCHAR2) – ORS block code.
- `CRS_TO_SELL` (NUMBER) – ORS block to sell.
- `CRS_SOLD` (NUMBER) – ORS block sold.
- `CRS_ELASTIC_SOLD` (NUMBER) – ORS block elastic sold.
- `CRS_ELASTIC` (NUMBER) – ORS block elastic.
- `CRS_INACTIVE_DATE` (DATE) – ORS block inactive date
- `REQUEST_ID` (NUMBER) – Internal ID.
- `PMS_ROOMCAT` (VARCHAR2) – External system room type label.
- `CRS_ROOMCAT` (VARCHAR2) – Room type.
- `ROOMCAT_SHORT_DESC` (VARCHAR2) – Room type label.
- `CRS_BOOKING_STATUS` (VARCHAR2) – Booking_status from allotment$header table.
- `CRS_STATUS` (VARCHAR2) – Status from allotment$header table.
- `CRS_DEDUCT_INVENTORY` (VARCHAR2) – Deduct_inventory from booking_status view (resort_booking_status table).

## Synonyms
- opera (weight 4.789999999999991)