# OPERA.INT_SID_PARAMETERS

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID
- `PARAMETER_VALUE` (VARCHAR2) – Value of the parameter
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Detailed information about the parameter
- `LOV_VALUES` (VARCHAR2) – SQL to execute to display the values in the LOV
- `DISPLAY_YN` (CHAR) **NOT NULL** – Flag to indicate whether to display the parameter or not
- `UPPER_CASE` (CHAR) **NOT NULL** – Whether to convert the value entered by the user to upper case or to retain the case
- `DISPLAY_NAME` (VARCHAR2) – Name of the parameter to be displayed.
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Name of the parameter
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `PARAMETER_GROUP` (VARCHAR2) **NOT NULL** – Group to which the parameter belongs

## Synonyms
- opera (weight 4.789999999999991)