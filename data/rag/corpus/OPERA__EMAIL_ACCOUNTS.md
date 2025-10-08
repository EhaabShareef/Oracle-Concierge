# OPERA.EMAIL_ACCOUNTS

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – APP_USER_ID from application$_user table
- `EMAIL` (VARCHAR2) **NOT NULL** – Email address
- `USERNAME` (VARCHAR2) – Email account user name.
- `PASSWORD` (VARCHAR2) – Email account password.
- `UPDATE_DATE` (DATE) – Credentials change date.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMAIL_ACCOUNTS.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)