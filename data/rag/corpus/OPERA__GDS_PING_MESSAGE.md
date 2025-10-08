# OPERA.GDS_PING_MESSAGE

## Columns
- `ECHO_TOKEN` (VARCHAR2) **NOT NULL** – Unique Key for each message.
- `STATUS` (VARCHAR2) – Error text.
- `ERROR_TEXT` (VARCHAR2)
- `RETRY_COUNT` (NUMBER) – Retry count for message.
- `ERROR_CODE` (VARCHAR2)
- `SUB_CODE` (VARCHAR2)
- `OLD_ECHO_TOKEN` (VARCHAR2)
- `RESEND_YN` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)