# OPERA.WEBPROPOSAL_INFO

## Columns
- `CALLER_ID` (NUMBER) **NOT NULL** – Unique ID of the CALLER_TYPE, either ACTIVITY ID or BUSINESS BLOCK ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `APP_SERVER_URL` (VARCHAR2) – The application server URL where the webProposal XSD can be accessed.
- `CALLER_TYPE` (VARCHAR2) **NOT NULL** – Possible values: BLOCK or ACTIVITY.

## Synonyms
- opera (weight 4.789999999999991)