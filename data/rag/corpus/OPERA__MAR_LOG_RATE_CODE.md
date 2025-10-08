# OPERA.MAR_LOG_RATE_CODE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code to be mapped.
- `MARKET_CODE` (VARCHAR2) **NOT NULL** – The market code for this rate.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – The transaction code associated with this rate.
- `REASON` (VARCHAR2) – The reason why the update was unsuccessful.
- `SUCCESSFUL_YN` (VARCHAR2) – Success Indicator ( Y or N )
- `INSERT_DATE` (DATE) **NOT NULL** – The date/time for this transaction.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user logged for this transaction.

## Synonyms
- opera (weight 4.789999999999991)