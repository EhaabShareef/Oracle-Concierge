# OPERA.CORPORATE_AGREEMENTS

## Columns
- `CA_ID` (NUMBER) **NOT NULL**
- `NAME_ID` (NUMBER) **NOT NULL**
- `MASTER_ACCOUNT` (VARCHAR2) **NOT NULL**
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE) **NOT NULL**
- `PROJECTED_ROOM_NIGHTS` (NUMBER)
- `COMMITTED_ROOM_NIGHTS` (NUMBER)
- `PAYMENT_TYPE` (VARCHAR2)
- `TA_COMMISSION_PCT` (NUMBER)
- `TA_COMMISSION_DESC` (VARCHAR2)
- `CHANNEL_CODE` (VARCHAR2)
- `MARKET_CODE` (VARCHAR2)
- `CONTACT` (VARCHAR2)
- `SALES_PERSON` (VARCHAR2)
- `BONUS_CHECK_YN` (VARCHAR2)
- `BONUS_CHECK_DESC` (VARCHAR2)
- `ACCOMMODATION_YN` (VARCHAR2)
- `ACCOMMODATION_DESC` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was inserted.
- `UPDATE_DATE` (DATE) **NOT NULL** – The last date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last modified this record.
- `PROJECTED_REVENUE` (VARCHAR2)
- `INACTIVE_DATE` (DATE) – Inactive date is to mark the record as if it is deleted.
- `JOB_NAME_ID` (VARCHAR2) – Job Name Id for applying rates.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `CONFERENCE_DESC` (VARCHAR2)
- `CA_DESC` (VARCHAR2)
- `CONFERENCE_YN` (VARCHAR2)
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted  this record.

## Synonyms
- opera (weight 4.789999999999991)