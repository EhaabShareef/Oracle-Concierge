# OPERA.STAGE_PROFILE_GUEST_LOGINS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Link to stage profiles.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Link to stage profiles.
- `LOGIN_NAME` (VARCHAR2) **NOT NULL** – Login Name of the guest.
- `PASSWORD` (VARCHAR2) – Password for the account.
- `SEC_QUESTION_CODE` (VARCHAR2) – Secret Question code.
- `SEC_ANSWER` (VARCHAR2) – Secret answer.
- `INACTIVE_DATE` (DATE) – Inactive date.
- `PASSWORD_CHANGE_DATE` (DATE) – Date the password was changed.
- `PWD_SYSTEM_GENERATED` (VARCHAR2) – Is the password system generated.
- `ACCOUNT_LOCKED` (DATE) – Is the account locked. The date time when the account was locked

## Synonyms
- opera (weight 4.789999999999991)