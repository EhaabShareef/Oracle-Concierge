# OPERA.GUEST_LOGIN_USERS

## Columns
- `LOGIN_NAME` (VARCHAR2) **NOT NULL** – Login Name of the guest.
- `NAME_ID` (NUMBER) **NOT NULL** – Login NameId of the guest.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `PASSWORD` (VARCHAR2) **NOT NULL**
- `SEC_QUESTION_CODE` (VARCHAR2)
- `SEC_ANSWER` (VARCHAR2)
- `COMMENTS` (VARCHAR2)
- `ACCOUNT_LOCKED` (DATE) – The date time when the account was locked.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `DOMAIN_CODE` (VARCHAR2) – Domain which own the weblogin.
- `SESSION_TIMEOUT` (DATE) – Indicates the time the account activation email was send.
- `LAST_LOGGIN_DATE` (DATE)
- `INSERT_SOURCE` (VARCHAR2)
- `INACTIVE_DATE` (DATE)
- `PASSWORD_CHANGE_DATE` (DATE) – Date the password was changed.
- `PWD_SYSTEM_GENERATED` (VARCHAR2) – Is the password system generated?

## Synonyms
- opera (weight 4.789999999999991)