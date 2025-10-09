# OPERA.APPLICATION_PARAMETER_NAMES

## Columns
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Internal parameter Name.
- `DESCRIPTION` (VARCHAR2) – Description of the parameter.
- `PARAMETER_GROUP` (VARCHAR2) – Group to which the parameter belongs.
- `LOV_VALUES` (VARCHAR2) – Stores SQL statement which is used for List of Values during run time.
- `EXPLANATION` (VARCHAR2) – Not Used.
- `DISPLAY_YN` (VARCHAR2) – This column used to determine if the parameter will display in Application Parameter form.
- `USED_IN_APP` (VARCHAR2) – Stores Application code for which this parameter is used.
- `CAN_DELETE_YN` (VARCHAR2) – Is this data required for the application? Can it be deleted?
- `PARAMETER_TYPE` (VARCHAR2) **NOT NULL** – This signifies which type of Parameter  D- Default F- Functional P-Normal Parameters.
- `STORED_IN_RESORT` (VARCHAR2) – Internal Field that tells whether the value of the field is stored in the resort table or in the application Parameter table itself.
- `PARAMETER_DISPLAY` (VARCHAR2) **NOT NULL** – Parameter Display name.
- `COPY_YN` (VARCHAR2) – Determines if a parameter value shall not be copied due to dependent business logic in the target property.
- `CORE_YN` (VARCHAR2) – Indicates if parameter is used for Core functionality
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)