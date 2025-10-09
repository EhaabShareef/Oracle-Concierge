# OPERA.DATABASE_WS

## Columns
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Database id links to databases table.
- `WS_CODE` (VARCHAR2) **NOT NULL** – Webservice code from the SID data.
- `WS_URL` (VARCHAR2) – URL for the webservice.
- `INACTIVE_DATE` (DATE) – Date of inactivation.
- `TIMEOUT_SECONDS` (NUMBER) – Number of seconds for time out for Http request.
- `RETRY_SECONDS` (NUMBER) – Number of seconds after which retry may be done.
- `LAST_TIME_FAILED` (DATE) – Date time last time the service failed.
- `CURRENT_HOST_VER` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)