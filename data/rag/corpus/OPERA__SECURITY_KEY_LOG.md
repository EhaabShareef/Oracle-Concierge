# OPERA.SECURITY_KEY_LOG

## Columns
- `APP_USER` (VARCHAR2) **NOT NULL** – The application user name. Same as in table APPLICATION$_USER
- `LOGGED_SECURITY_KEY` (VARCHAR2) **NOT NULL** – Security key for the user which will be session dependent
- `LAST_LOGGED_TIMESTAMP` (DATE) **NOT NULL** – Date and time the user was logged in last time. Will be updated each time the security key is validated

## Synonyms
- opera (weight 4.789999999999991)