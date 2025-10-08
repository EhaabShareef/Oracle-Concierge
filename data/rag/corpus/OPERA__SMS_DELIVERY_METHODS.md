# OPERA.SMS_DELIVERY_METHODS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `PARTNERID` (VARCHAR2) **NOT NULL** – Partner/User ID with the SMS delivery company.
- `SERVICE_TYPE` (VARCHAR2) **NOT NULL** – SMTP service for e-mail relaying. ex: webmails.micros.com
- `SERVICE_ID` (VARCHAR2) **NOT NULL** – Service Id/Account Name/Sender Name.
- `URL_NAME` (VARCHAR2) **NOT NULL**
- `URL_PARAMETER` (VARCHAR2) **NOT NULL**
- `SERVICE_SUBJECT` (VARCHAR2) – Subject for SMS Confirmation.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `SERVICE_PASSWORD` (VARCHAR2) – Password with the SMS delivery company.
- `SERVICE_FORMAT` (VARCHAR2) – Configuration for part of URL or Email.
- `MSG_TIMEOUT` (NUMBER)
- `DELIV_METHOD` (VARCHAR2) – Type of Delivery Method HTTP/SMTP.

## Synonyms
- opera (weight 4.789999999999991)