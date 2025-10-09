# OPERA.MAIL_LOV

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL**
- `TABLE_NAME` (VARCHAR2) **NOT NULL**
- `FIELD_NAME` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL**
- `LOV_QUERY` (VARCHAR2) **NOT NULL**
- `MULTI_SELECT_YN` (VARCHAR2)
- `COLUMN1_DESC` (VARCHAR2) – Description of the first column in query.
- `COLUMN2_DESC` (VARCHAR2) – Description of the second column in query.
- `COLUMN3_DESC` (VARCHAR2) – Description of the third column in query.
- `COLUMN_NUM` (NUMBER) – Number of columns in the query.
- `RESORT_COLUMN` (VARCHAR2) – Indicates which query column contains the resort column.
- `ORDER_BY` (VARCHAR2) – Contains ORDER BY clause for LOV.

## Synonyms
- opera (weight 4.789999999999991)