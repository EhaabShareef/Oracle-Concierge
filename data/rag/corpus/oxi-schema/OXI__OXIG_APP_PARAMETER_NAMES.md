# OXI.OXIG_APP_PARAMETER_NAMES

> This table stores Interface Application settings and Interface Conversion Code Defaults.

## Columns
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Interface Application setting/Conversion code internal name.
- `DISPLAY_NAME` (VARCHAR2) **NOT NULL** – Interface Application setting/Conversion code display name.
- `SHORT_DESC` (VARCHAR2) **NOT NULL** – Interface Application setting/Conversion code display description.
- `DESCRIPTION` (VARCHAR2) – Detail Description of Interface Application setting/Conversion code.
- `PARAMETER_GROUP` (VARCHAR2) **NOT NULL** – Opera 9 Group to which the Interface Application setting/Conversion code belongs.
- `V5_PARAMETER_GROUP` (VARCHAR2) – V5 Group to which the Interface Application setting/Conversion code belongs.
- `PARENT_PARAMETER_NAME` (VARCHAR2) – Parent Parameter name.
- `VALUE_TYPE` (VARCHAR2) – Interface Application setting/Conversion code value data type. INTEGER, DOUBLE, STRING, YN, SINGLE_SELECT_LOV, MULTI_SELECT_LOV.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `PARAMETER_TYPE` (VARCHAR2) – This signifies how the parameter is represented in Interface Control screen,  S- Setting, P- Parameter.
- `EDITABLE_YN` (VARCHAR2) – Flag which indicates that this parameter is meant for read-only purpose.
- `PARAM_RULE` (VARCHAR2) – Rule to evaluate the parameter value.
- `PARAM_CONVERSION_TYPE` (VARCHAR2) **NOT NULL** – Flag to distinguish if the parameter is stored in D)efault or (P)arameter table.
- `VISIBILITY_RULE` (VARCHAR2) – Function to determine whether the parameter is visible on the Interface Control screen or not.
- `VALIDATION_RULE` (VARCHAR2) – Function to validate the parameter value change.
- `DISPLAY_YN` (VARCHAR2) – Flag to indicate whether parameter will display in the Interface Control screen.
- `UPDATE_RULE` (VARCHAR2) – This will be the custom function used to update parameters if needed.
- `LOV_VALUES` (VARCHAR2) – Stores Opera 9 LOV Name/SQL statement which is used for List of Values during run time.

## Synonyms
- opera (weight 4.789999999999991)