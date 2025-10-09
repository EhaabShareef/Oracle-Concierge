# OPERA.APPLICATION_PARAMETERS$_BAK

## Columns
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Internal parameter Name
- `PARAMETER_VALUE` (VARCHAR2) – Value for the parameter.
- `DESCRIPTION` (VARCHAR2) – Description of the parameter.
- `PARAMETER_GROUP` (VARCHAR2) – Group to which the parameter belongs.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `LOV_VALUES` (VARCHAR2) – Stores SQL statement which is used for List of Values during run time.
- `EXPLANATION` (VARCHAR2) – Not Used.
- `DISPLAY_YN` (VARCHAR2) – This column used to determine if the parameter will display in Application Parameter form.
- `USED_IN_APP` (VARCHAR2) – Stores Application code for which this parameter is used.
- `CAN_DELETE_YN` (VARCHAR2) – Is this data requried for the application? Can it be deleted?
- `PARAMETER_TYPE` (VARCHAR2) **NOT NULL**
- `STORED_IN_RESORT` (VARCHAR2)
- `PARAMETER_DISPLAY` (VARCHAR2) **NOT NULL** – Parameter Display name
- `ORDER_BY` (NUMBER) – Display Sequence
- `CORE_YN` (VARCHAR2) – Indicates if parameter is used for Core functionality.
- `COPY_YN` (VARCHAR2) – Determines if a parameter value shall not be copied due to dependent business logic in the target property.

## Synonyms
- opera (weight 4.789999999999991)