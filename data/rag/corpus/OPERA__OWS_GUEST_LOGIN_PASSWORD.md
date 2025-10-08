# OPERA.OWS_GUEST_LOGIN_PASSWORD

## Columns
- `PASSWORD` (VARCHAR2) **NOT NULL** – Store password used previously
- `PWD_CHG_NO` (NUMBER) **NOT NULL** – Password change number
- `INSERT_USER` (NUMBER) **NOT NULL** – User who changed the password
- `INSERT_DATE` (DATE) **NOT NULL** – Date when changed
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `LOGIN_NAME` (VARCHAR2) **NOT NULL** – login name which is foreign key to guest_login_users

## Synonyms
- opera (weight 4.789999999999991)