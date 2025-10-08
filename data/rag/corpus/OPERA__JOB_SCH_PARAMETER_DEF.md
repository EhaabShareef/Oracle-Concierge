# OPERA.JOB_SCH_PARAMETER_DEF

## Columns
- `LIST_CODE` (VARCHAR2) **NOT NULL** – List code for list of paramters.
- `PARAM_CODE` (VARCHAR2) **NOT NULL** – Code for the parameter.
- `PARENT_PARAM_CODE` (VARCHAR2) – Parent parameter code for the parameter.
- `DISPLAY_NAME` (VARCHAR2) – Display name of the parameter.
- `DATATYPE` (VARCHAR2) – Datatype of the paramter.
- `DEFAULT_VALUE` (VARCHAR2) – Default value of the paramter.
- `DELETE_YN` (VARCHAR2) – Can delete flag for the parameter.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)