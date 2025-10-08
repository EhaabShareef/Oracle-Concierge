# OPERA.QB_UDE_PARAM

> Collection of User Defined Expressions (UDEs) created with Query Builder Applilcation

## Columns
- `UDE_CODE` (VARCHAR2) **NOT NULL** – User Defined Expression code.
- `PARAM_NAME` (VARCHAR2) **NOT NULL** – Internal name of the parameter.
- `PARAM_LABEL` (VARCHAR2) – Display name of the parameter.
- `DATA_TYPE` (VARCHAR2) – Data type of the parameter.
- `DEFAULT_VALUE` (VARCHAR2) – Value assigned to character type parameter by default when the UDE is utilized by the Query Builder.
- `LOV_QUERY` (VARCHAR2) – SQL script utilized to generate a list of values for the parameter.
- `REG_EXPR` (VARCHAR2) – Regular expression used to validate the format of a parameter value.
- `MIN_VALUE` (VARCHAR2) – Minimum value accepted for a character parameter value.
- `MAX_VALUE` (VARCHAR2) – Maximum value accepted for a character parameter value.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DEFAULT_DVALUE` (DATE) – Value assigned to date type parameter by default when the UDE is utilized by the Query Builder.
- `DEFAULT_NVALUE` (NUMBER) – Value assigned to number type parameter by default when the UDE is utilized by the Query Builder.
- `MIN_DVALUE` (DATE) – Minimum value accepted for a date parameter value.
- `MAX_DVALUE` (DATE) – Maximum value accepted for a date parameter value.
- `MIN_NVALUE` (NUMBER) – Minimum value accepted for a numeric parameter value.
- `MAX_NVALUE` (NUMBER) – Maximum value accepted for a numeric parameter value.
- `MANDATORY_YN` (VARCHAR2) – Indicates whether the parameter requires a value or not.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PARAM_DESC` (VARCHAR2) – Description of the parameter.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QB_UDE_PARAM.UDE_CODE **constraint** OPERA.QB_UDE.UDE_CODE (confidence 0.9)