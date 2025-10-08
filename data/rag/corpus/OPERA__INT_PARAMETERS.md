# OPERA.INT_PARAMETERS

## Columns
- `INTERFACE_ID` (VARCHAR2) – Interface ID
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `PARAMETER_GROUP` (VARCHAR2) – Group to which the parameter belongs
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Name of the parameter
- `PARAMETER_VALUE` (VARCHAR2) – Value of the parameter
- `DESCRIPTION` (VARCHAR2) – Detailed information about the parameter
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `LOV_VALUES` (VARCHAR2) – SQL to execute to display the values in the LOV
- `EXPLANATION` (VARCHAR2) – Not Used
- `USED_IN` (VARCHAR2) – Not Used
- `DISPLAY_YN` (CHAR) – Flag to indicate whether to display the parameter or not
- `USED_IN_APP` (VARCHAR2) – Not Used
- `UPPER_CASE` (CHAR) **NOT NULL** – Whether to convert the value entered by the user to upper case or to retain the case
- `ENABLED_YN` (VARCHAR2)
- `DISPLAY_NAME` (VARCHAR2) – Name of the parameter to be displayed.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `UPDATE_DATE` (DATE) – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_PARAMETERS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_PARAMETERS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)