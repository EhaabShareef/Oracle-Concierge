# OPERA.MAIL_SELECT_FIELDS

## Columns
- `LIST_ID` (NUMBER) **NOT NULL**
- `TABLE_NAME` (VARCHAR2) **NOT NULL**
- `FIELD_NAME` (VARCHAR2) **NOT NULL**
- `VIRTUAL_YN` (VARCHAR2) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_SELECT_FIELDS.LIST_ID **constraint** OPERA.MAIL_FIELD_LIST.LIST_ID (confidence 0.9)