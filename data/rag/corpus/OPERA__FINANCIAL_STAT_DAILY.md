# OPERA.FINANCIAL_STAT_DAILY

## Columns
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
- `CENTRAL_EXCHANGE_RATE` (NUMBER) – Exchange Rate between Central Currency and Property Currency Code.
- `CHECK_NUMBER` (VARCHAR2)
- `CHECK_NUMBER_ID` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)