# OPERA.MENU$_URLS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that record belongs to.
- `FORM_MODULE` (VARCHAR2) **NOT NULL** – Internal code, It is not shown on any screen.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Name of the menu option for which URL can be specified.
- `LICENSE_CODE` (VARCHAR2) – If specified and license code is off, record will not be shown license code is on, recode will show
- `PARAMETER_NAME` (VARCHAR2) – If specified and parameter is off, record will not be shown parameter is on, recode will show 
- `CONFIG_MODE` (VARCHAR2) – If specified, the record will show only in that mode.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `INACTIVE_MODE` (VARCHAR2) – If specified, the record will be hidden in this mode.
- `BROWSER_WINDOW_PROPERTIES` (VARCHAR2) – Window properties used when calling the URL.
- `SSO_WEBSERVICE_URL` (VARCHAR2) – Stores the SSO Web Service URL used for authenticating the connection with OPERA.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `URL` (VARCHAR2) – URL to be shown on menu selection. Three parameters can be passed in the URL 1) ^O_RESORT_ID for Resort ID 2) ^O_USER_ID for application suer ID 3) ^O_USER_NAME for application user

## Synonyms
- opera (weight 4.789999999999991)