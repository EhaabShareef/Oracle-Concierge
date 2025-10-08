# OPERA.APP_LOGIN_LOG

## Columns
- `LOG_SEQ_ID` (NUMBER) **NOT NULL** – The primary key for this table. value is APP_LOGIN_LOG_SEQNO.nextval
- `APP_USER_ID` (NUMBER) – Llogged users, application user id
- `STATION_ID` (VARCHAR2) – Logged users, station id.
- `LAST_LOGGED_TIME` (DATE) – Time the user last logged.
- `LAST_LOGGED_RESORT` (VARCHAR2) – The resort to which user logged last
- `SID` (NUMBER) – Oracle Session ID.
- `SERIAL#` (NUMBER) – Oracle Session Serial Number.
- `INST_ID` (NUMBER) – Oracle Instance ID.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `LOGGED_TERMINALS` (VARCHAR2) – List of workstations the user is currently logged on.

## Synonyms
- opera (weight 4.789999999999991)