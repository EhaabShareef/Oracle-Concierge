# OPERA.OPERA_SSO_LOG

## Columns
- `LOG_ID` (NUMBER) **NOT NULL** – Internal ID based on sequence.
- `SOURCE_SYSTEM_ID` (VARCHAR2) – Source application ID that initiated the access.
- `TARGET_SYSTEM_ID` (VARCHAR2) – Target application ID that was accessed.
- `ACCESS_TS` (TIMESTAMP(6)) – Access timestamp.
- `TOKEN` (VARCHAR2) – Security token used for the authentication.
- `LANDING_ZONE` (VARCHAR2) – OPERA screen that was accessed.
- `SUCCESS_YN` (VARCHAR2) – Flag indicating if the access attempt was successful .
- `FAILURE_REASON` (VARCHAR2) – Failure reason, if unsuccessful.
- `OPERA_APP_USER` (VARCHAR2) – OPERA application user login name.  Links to APPLICATION$_USER.APP_USER.

## Synonyms
- opera (weight 4.789999999999991)