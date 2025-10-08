# OPERA.MEMBERSHIP_TRX_REVENUES

## Columns
- `TRANSACTION_DATE` (DATE) **NOT NULL** – Date which transaction ocurred.
- `TRANSACTION_REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Transaction code.
- `LOCAL_REVENUE_AMOUNT` (NUMBER) – Revnue calculated by PMS.
- `CENTRAL_REVENUE_AMOUNT` (NUMBER) – Revenue calculated by Central System.
- `MEMBERSHIP_TRX_LINK_ID` (NUMBER) **NOT NULL**
- `QUALIFIED_REVENUE_YN` (VARCHAR2) – Indicates if the revenue was qualified for any membership points. This is only for information purpose only.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)