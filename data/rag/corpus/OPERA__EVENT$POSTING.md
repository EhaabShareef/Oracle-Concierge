# OPERA.EVENT$POSTING

## Columns
- `EV_POST_ID` (NUMBER) **NOT NULL** – Event Post ID, Primary Key
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `REVENUE_INCLUDED` (NUMBER) – Included Revenue Amount
- `REVENUE_EXTRA` (NUMBER) – Extra Revenue Amount
- `INSERT_USER` (NUMBER) – Insert User
- `BOOK_ID` (NUMBER) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL**
- `POSTED_TO_INCL` (NUMBER)
- `POSTED_TO_EXTRA` (NUMBER)
- `POSTED_DATE_INCL` (DATE)
- `POSTED_DATE_EXTRA` (DATE)
- `POSTED_BY_RESORT` (VARCHAR2)
- `POSTED_BY_ID` (NUMBER)
- `POSTED_BY` (VARCHAR2)
- `TRX_NO_INCL` (NUMBER)
- `TRX_NO_EXTRA` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `SVC_TRX_NO_EXTRA` (NUMBER) – Transaction ID for Service Charge included Revenue.
- `SVC_CALCULATION_RULE_INCLUDED` (VARCHAR2) – Service Charge is calculated [NET] or [GROSS] for Included Revenue ?
- `SVC_TRX_CODE_INCLUDED` (VARCHAR2) – Service Charge Transaction Code for Included Revenue.
- `SVC_PCT_INCLUDED` (NUMBER) – Service Charge Percentage for Included Revenue.
- `SVC_CALCULATION_RULE_EXTRA` (VARCHAR2) – Service Charge is calculated [NET] or [GROSS] for Extra Revenue ?
- `SVC_TRX_CODE_EXTRA` (VARCHAR2) – Service Charge Transaction Code for Extra Revenue.
- `SVC_PCT_EXTRA` (NUMBER) – Service Charge Percentage for Extra Revenue.
- `UNITS` (NUMBER) – Number of units which will be used to calculate the total revenue to be posted.
- `CHEQUE_NUMBER` (VARCHAR2) – Cheque Number
- `INSERT_DATE` (DATE) – Insert Date
- `TRX_CODE_INCLUDED` (VARCHAR2) – Transactioncode for Included Revenue
- `TRX_CODE_EXTRA` (VARCHAR2) – Transactioncode for Extra Revenue
- `SVC_TRX_NO_INCL` (NUMBER) – Transaction ID for Service Charge extra Revenue.
- `UNIT_PRICE` (NUMBER) – The unit price of the resource in catering currency defined at business block level. This will be converted to target currency at the time of posting.

## Synonyms
- opera (weight 4.789999999999991)