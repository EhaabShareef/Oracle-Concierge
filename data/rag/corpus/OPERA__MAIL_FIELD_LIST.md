# OPERA.MAIL_FIELD_LIST

## Columns
- `LIST_ID` (NUMBER) **NOT NULL**
- `SOURCE_ID` (NUMBER) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL**
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `LIST_CODE` (VARCHAR2) – Code allows to distinguish between field list created by user and predefined field list inserted with SID data
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `RESORT` (VARCHAR2) – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_SELECT_FIELDS.LIST_ID **constraint** OPERA.MAIL_FIELD_LIST.LIST_ID (confidence 0.9)
- OPERA.MAIL_FIELD_LIST.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)