# OPERA.REAL_TIME_REQ_RESPONSE

> Table is used to store the request and responses for HILTON - SCR#162348, in future this table can be used for similar real time request response models.

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Unique identifier for the request.
- `RESORT` (VARCHAR2) – Property where the request got generated.
- `INTERFACE_ID` (VARCHAR2) – Interface or external system for which the request got generated.
- `REQUEST` (CLOB) – Request sent to the external system.
- `RESPONSE` (CLOB) – Response Received from the external system.
- `REQUEST_DATE` (DATE) – Date when the request was initiated.
- `USER_ID` (NUMBER) – User who initiated the request.
- `STATUS` (VARCHAR2) – Status of the request.
- `DATABASE_ID` (VARCHAR2) – Database id against the request is made.
- `SERVICE_CODE` (VARCHAR2) – Code of the module or web-service for which the request was made.
- `WS_URL` (VARCHAR2) – URL against which the service is called.
- `WS_FUNCTION` (VARCHAR2) – Function or action of the webservice.
- `ERROR_MESSAGE` (VARCHAR2) – Error message text.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)