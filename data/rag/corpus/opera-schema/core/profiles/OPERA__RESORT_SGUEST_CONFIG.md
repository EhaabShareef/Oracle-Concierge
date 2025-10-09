# OPERA.RESORT_SGUEST_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `OPERA_SITE_ID` (VARCHAR2) – OPERA site ID as defined by StarGuest, used during Single Sign-On into OPERA.
- `SGUEST_APPLICATION_URL` (VARCHAR2) **NOT NULL** – Stores the base URL for calling the StarGuest application from OPERA.
- `SGUEST_TARGET_MEMBER_CODE` (VARCHAR2) **NOT NULL** – Stores the StarGuest code needed when requesting a token, performed from the OPERA screens when calling into StarGuest.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `COMM_PREF_WS_URL` (VARCHAR2) – URL for Text Preferences Web Service.
- `COMM_PREF_WS_TIMEOUT_SECONDS` (NUMBER) – Text Preferences Web Service time out setting (in seconds).
- `TRANSLATION_WS_URL` (VARCHAR2) – URL for Translation Web Service.
- `TRANSLATION_WS_TIMEOUT_SECONDS` (NUMBER) – Translation Web Service time out setting (in seconds).
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `OPERA_SITE_PASSWORD` (VARCHAR2) **NOT NULL** – OPERA site password as defined by StarGuest, used during Single Sign-On into OPERA.
- `SGUEST_SSO_TOKEN_MIN_EXP_TIME` (NUMBER) **NOT NULL** – Token expiration time ( between 1 and 60 minutes ). After expiration OPERA will request a new token from StarGuest, applicable at the time of logging into OPERA  from StarGuest OR when a user tries to access StarGuest from OPERA.

## Synonyms
- opera (weight 4.789999999999991)