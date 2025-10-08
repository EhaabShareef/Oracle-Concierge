# OPERA.MAIL_CONDITIONS

## Columns
- `QUERY_ID` (NUMBER) **NOT NULL**
- `TABLE_NAME` (VARCHAR2) **NOT NULL**
- `FIELD_NAME` (VARCHAR2) **NOT NULL**
- `OPERATOR_ID` (NUMBER)
- `PARAM1` (VARCHAR2)
- `PARAM2` (VARCHAR2)
- `PARAM3` (VARCHAR2)
- `OPEN_BRACKET` (NUMBER)
- `CLOSE_BRACKET` (NUMBER)
- `JOIN_CONDITION` (VARCHAR2)
- `JOIN_SEQUENCE` (NUMBER) **NOT NULL**
- `MULTI_VALUE_YN` (VARCHAR2)
- `VIRTUAL_YN` (VARCHAR2)
- `FUNCTION1_ID` (NUMBER) – References the function for the first parameter.
- `FUNCTION2_ID` (NUMBER) – References the function for the second parameter.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL**
- `MAIL_CONDITIONS_CODE` (VARCHAR2) – Globally unique ID using SYS_GUID() as the source.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_CONDITIONS.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)
- OPERA.MAIL_CONDITIONS.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)