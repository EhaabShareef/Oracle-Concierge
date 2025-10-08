# OPERA.MAIL_OPERATOR_DETAILS

## Columns
- `OPERATOR_ID` (NUMBER) **NOT NULL**
- `OPTYPE` (NUMBER) **NOT NULL**
- `DESCRIPTION` (VARCHAR2)
- `REALISATION` (VARCHAR2)
- `VISUALISATION` (VARCHAR2)
- `MULTI_VALUE_YN` (VARCHAR2)
- `EXECUTE_YN` (VARCHAR2)
- `USE_TRANSFORMATION_YN` (VARCHAR2) – Apply data transformation before building query to improve performance i.e. add quotes around real value.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_OPERATOR_DETAILS.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)