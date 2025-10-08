# OPERA.STAGE_FIN_STAT_DAILY

## Columns
- `STAGE_RECORD_ID` (NUMBER) **NOT NULL**
- `INTERFACE_ID` (VARCHAR2) **NOT NULL**
- `IMPORT_DATE` (DATE)
- `STAGE_STATUS` (VARCHAR2)
- `STAGE_SUSPENSE_REASON` (VARCHAR2)
- `SET_ID` (NUMBER)
- `CONFIRMATION_ID` (VARCHAR2)
- `RESERVATION_ID` (VARCHAR2)
- `MF_CONFIRMATION_LEG_NO` (NUMBER)
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `PMS_RESV_NO` (VARCHAR2) **NOT NULL** – PMS Reservation Number.
- `PMS_DEPT_CODE` (VARCHAR2) **NOT NULL** – Original Department Code in PMS. (Not Linked to any Reference Table)
- `PMS_NAME_ID` (VARCHAR2) – PMS Profile ID.
- `RESV_NAME_ID` (NUMBER) – Opera Reservation ID.
- `NAME_ID` (NUMBER) – Guest ID.
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `TC_SUBGROUP` (VARCHAR2) – Transaction Subgroup.
- `MARKET_CODE` (VARCHAR2) – Market Code on the Reservation.
- `NET_AMOUNT` (NUMBER) – NET Posted Amount.
- `GROSS_AMOUNT` (NUMBER) – GROSS Posted Amount.
- `CENTRAL_CURRENCY_CODE` (VARCHAR2) – Central Currency Code used for currency conversion.
- `COMPANY_ID` (NUMBER)
- `CHECK_NUMBER` (VARCHAR2)
- `CHECK_NUMBER_ID` (VARCHAR2)
- `CENTRAL_EXCHANGE_RATE` (NUMBER) – Exchange Rate between Central Currency and Property Currency Code.

## Synonyms
- opera (weight 4.789999999999991)