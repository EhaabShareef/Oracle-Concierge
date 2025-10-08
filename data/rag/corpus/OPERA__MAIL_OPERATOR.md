# OPERA.MAIL_OPERATOR

## Columns
- `OPERATOR_ID` (NUMBER) **NOT NULL**
- `DATA_TYPE` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) **NOT NULL**
- `VIRTUAL_YN` (VARCHAR2)
- `DEFAULT_YN` (VARCHAR2)
- `DERIVED_YN` (VARCHAR2)
- `SOURCE_ID` (NUMBER)
- `FIELD_NAME` (VARCHAR2)
- `OPERATOR_CODE` (VARCHAR2) – Unique operator code
- `INTERNAL_YN` (VARCHAR2) – Operator visible to the user
- `USE_NULL_YN` (VARCHAR2) – Operator expression compares field with NULL value.
- `SUBQUERY_ID` (NUMBER) – Subquery ID where the condition using this operator is used.
- `DEFAULT_ORDERBY` (NUMBER) – Indicates the order in which to assign a default operator.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_OPERATOR_DETAILS.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)
- OPERA.MAIL_CONDITIONS.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)
- OPERA.MAIL_NOTSHOW_OP_FOR_FIELD.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)
- OPERA.MAIL_OPERATOR.SUBQUERY_ID **constraint** OPERA.MAIL_SUBQUERY.SUBQUERY_ID (confidence 0.9)