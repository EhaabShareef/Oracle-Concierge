# OPERA.QB_UDE

> Collection of User Defined Expressions (UDE) created with Query Builder Applilcation

## Columns
- `UDE_CODE` (VARCHAR2) **NOT NULL** – User Defined Expression code.
- `UDE_GROUP` (VARCHAR2) – User Defined Expression group.
- `UDE_DESC` (VARCHAR2) – User Defined Expression description
- `ENTITY_NAME` (VARCHAR2) – Internal name of the main data entity on which this expression is based.
- `DATA_TYPE` (VARCHAR2) – Data type of the User Defined Expression.
- `UDE_TYPE` (VARCHAR2) – Type of the User Defined Expression.
- `UDE_LOV` (VARCHAR2) – SQL Script used to generate a list of values for the User Defined Expression.
- `UDE_TEXT` (CLOB) – SQL text of the User Defined Expression.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `SID_YN` (VARCHAR2) – Indicates whether the record is SID data or not.
- `RESORT` (VARCHAR2) – Resort to which this User Defined Expressions belongs.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UDE_NAME` (VARCHAR2) – User Defined Expression internal name.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QB_UDE_PARAM.UDE_CODE **constraint** OPERA.QB_UDE.UDE_CODE (confidence 0.9)