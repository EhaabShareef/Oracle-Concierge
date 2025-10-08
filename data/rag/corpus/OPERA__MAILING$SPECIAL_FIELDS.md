# OPERA.MAILING$SPECIAL_FIELDS

## Columns
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Field Name
- `DESCRIPTION` (VARCHAR2) – Description
- `QUERY_SOURCE` (VARCHAR2) **NOT NULL** – Source View Names. valid values ACCOUNT_VIEW / CONTACT_VIEW / BOOKING_BROWSE / ACTIVITY_VIEW
- `QUERY_STATEMENT` (VARCHAR2) **NOT NULL** – SQL Query Statement
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INSERT_DATE` (DATE) – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)