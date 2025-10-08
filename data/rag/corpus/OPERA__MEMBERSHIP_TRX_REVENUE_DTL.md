# OPERA.MEMBERSHIP_TRX_REVENUE_DTL

## Columns
- `MEM_TRX_REV_DTL_ID` (NUMBER) **NOT NULL**
- `TRANSACTION_DATE` (DATE) **NOT NULL** – Date which transaction ocurred.
- `TRANSACTION_REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Transaction code.
- `LOCAL_REVENUE_AMOUNT` (NUMBER) – Revenue calculated by PMS.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `MEMBERSHIP_TRX_LINK_ID` (NUMBER) **NOT NULL** – Links stays and transactions to rate and revenues.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `FOLIO_VIEW` (VARCHAR2) **NOT NULL**
- `CENTRAL_REVENUE_AMOUNT` (NUMBER) – Revenue calculated by Central System.

## Synonyms
- opera (weight 4.789999999999991)