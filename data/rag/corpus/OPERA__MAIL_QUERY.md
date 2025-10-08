# OPERA.MAIL_QUERY

## Columns
- `QUERY_ID` (NUMBER) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL**
- `SOURCE_ID` (NUMBER) **NOT NULL**
- `INTERNAL_YN` (VARCHAR2)
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `TEMPORARY_YN` (VARCHAR2) – Query created by user is stored permanently, Query created by mail merge from ACCOUNT or BOOKING form is temporary.
- `MAIL_QUERY_CODE` (VARCHAR2) – Globally unique ID using SYS_GUID() as the source.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `QUERY_CODE` (VARCHAR2) – Code allows to distinguish between query created by user and predefined queries inserted with SID data

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_PARAMETERS.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.MAIL_CONDITIONS.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.WELCOME_OFFER_ALERT_CONFIG.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.MAIL_HITLIST.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.MAIL_QUERY.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)