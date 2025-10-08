# OPERA.MAIL_NOTSHOW_OP_FOR_FIELD

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL** – MAIL_SOURCE ID where tablename.fieldname belongs to, when applicable to all sources use -1.
- `TABLENAME` (VARCHAR2) **NOT NULL** – Table where the fieldname belongs to.
- `FIELDNAME` (VARCHAR2) **NOT NULL** – Field Name.
- `OPERATOR_ID` (NUMBER) **NOT NULL** – MAIL_OPERATOR ID to be hidde nfor the particular tablename.filed in a particular datasource.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_NOTSHOW_OP_FOR_FIELD.OPERATOR_ID **constraint** OPERA.MAIL_OPERATOR.OPERATOR_ID (confidence 0.9)