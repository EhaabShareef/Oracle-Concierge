# OPERA.MAIL_HITLIST

## Columns
- `QUERY_ID` (NUMBER) **NOT NULL**
- `SOURCE_ID` (NUMBER) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL**
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `HITLIST_ID` (NUMBER) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_HITLIST.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.MAIL_HITLIST.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)