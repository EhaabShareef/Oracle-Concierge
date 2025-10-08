# OPERA.OPERA_LOGS

## Columns
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `INSERT_TIMESTAMP` (TIMESTAMP(6)) – The timestamp the record was created.
- `SEQ_NO` (NUMBER) – The unique sequence number of the record.
- `LOG_TEXT` (VARCHAR2) – The log text.
- `LOG_LEVEL` (NUMBER) – The log level.
- `PLSQL_UNIT` (VARCHAR2) – The progam unit that inserted the log record.
- `PLSQL_LINE` (NUMBER) – The line of code that inserted the log record.
- `OPERATION_NAME` (VARCHAR2) – The operation for which the record was inserted.
- `ORIGIN` (VARCHAR2) – The name of the legacy logging API, if applicable.
- `ORIGIN_ID` (VARCHAR2) – The ID provided by the legacy logging API, if applicable
- `ECID` (VARCHAR2) – The execution context ID.
- `INSERT_USER` (NUMBER) – The internal ID of the user who created the record.
- `INSERT_USER_NAME` (VARCHAR2) – The name of the user who created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSTANCE_NO` (NUMBER) – The DB instance number (INSTANCE).
- `SID_NO` (NUMBER) – The session identifier (SID).
- `GUID` (RAW) – The globally unique ID (SYS_GUID) of this record.
- `DB_HOST_NAME` (VARCHAR2) – The host name of the DB server (SERVER_HOST).
- `EDITION_NAME` (VARCHAR2) – The DB edition name (SESSION_EDITION_NAME)
- `SCHEMA_NAME` (VARCHAR2) – The schema name the session is connected to (SESSION_USER)
- `AUDSID_NO` (NUMBER) – The auditing session identifier (SESSIONID).

## Synonyms
- opera (weight 4.789999999999991)