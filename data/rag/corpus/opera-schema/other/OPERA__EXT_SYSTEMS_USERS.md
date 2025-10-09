# OPERA.EXT_SYSTEMS_USERS

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – Application User ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `EXT_SYSTEM_CODE` (VARCHAR2) **NOT NULL** – External System Code.
- `EXTERNAL_ID` (VARCHAR2) **NOT NULL** – Assigned User ID from External System.
- `IN_TOKEN` (VARCHAR2) – Inbound token value from external system.
- `IN_TOKENEXP_TS` (TIMESTAMP(6)) – Inbound token expiration timestamp.
- `OUT_TOKEN` (VARCHAR2) – Outbound token value from external system.
- `OUT_TOKENEXP_TS` (TIMESTAMP(6)) – Outbound token expiration timestamp.
- `LOGIN_YN` (VARCHAR2) – Indicating if the user previously logged in.
- `SOURCEMEMBERID` (VARCHAR2) – Source member ID from external system.
- `IN_TOKEN_RCV_TS` (TIMESTAMP(6)) – Timestamp of the last inbound token detail message was received.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXT_SYSTEMS_USERS.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)