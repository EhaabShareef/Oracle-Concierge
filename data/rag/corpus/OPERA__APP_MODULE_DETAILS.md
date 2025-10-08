# OPERA.APP_MODULE_DETAILS

## Columns
- `APP_MODULE_ID` (NUMBER) **NOT NULL** – Internal module id
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Parameter name
- `DATE_FORMAT_MASK` (VARCHAR2) – Date format from hotel setup
- `ORDER_BY` (NUMBER) – Display sequence
- `LOV_SQL` (VARCHAR2) – LOV sql
- `LOV_VALIDATE` (VARCHAR2) – LOV validate Y/N
- `OFFSET` (NUMBER) – used for Date Offset calculations, like Business_date - 10
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DATA_TYPE` (VARCHAR2) – Data type of the parameter
- `PARAMETER_VALUE` (VARCHAR2) – Parameter value
- `PARAMETER_LABEL` (VARCHAR2) – Label of the parameters

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_MODULE_DETAILS.APP_MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)