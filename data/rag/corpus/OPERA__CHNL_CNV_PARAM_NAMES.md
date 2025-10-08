# OPERA.CHNL_CNV_PARAM_NAMES

## Columns
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Internal parameter Name.
- `PARAMETER_DISPLAY` (VARCHAR2) **NOT NULL** – Parameter Display name.
- `DESCRIPTION` (VARCHAR2) – Description of the parameter.
- `DEFAULT_VALUE` (VARCHAR2) – Parameter default value for new properties.
- `LOV_VALUES` (VARCHAR2) – Stores SQL statement which is used for List of Values during run time.
- `USED_IN_APP` (VARCHAR2) **NOT NULL** – Stores Application code for which this parameter is used.
- `FORBID_COPY_YN` (VARCHAR2) – Can copy parameter value to other properties
- `CAN_DELETE_YN` (VARCHAR2) – Is this data required for the application? Can it be deleted?
- `NULL_ALLOWED_YN` (VARCHAR2) – Indicates whether the value can be null or not
- `FREE_TEXT_YN` (VARCHAR2) – Indicates whether the value will be validated against the LOV or not
- `MIXED_CASE_YN` (VARCHAR2) – Case restriction to apply to parameter value
- `EXTENDED_LOV_YN` (VARCHAR2) – Indicates whether a three columsn lov is required
- `MULTISELECT_YN` (VARCHAR2) – Indicates whether the lov will accept multiple values
- `LOV_WINDOW_TTL` (VARCHAR2) – Title of the LOV window
- `LOV_DESC_LBL` (VARCHAR2) – Description label in the LOV window
- `LOV_VALIDATE_FUNC` (VARCHAR2) – Validation function for the parameter value
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `PARAM_PROPERTIES` (VARCHAR2) – Additional properties for the parameter encoded in a sequence of PROPERTY="VALUE" pairs.
- `PARAMETER_TYPE` (VARCHAR2) **NOT NULL** – This signifies which type of Parameter  P-Parameters S-Setting.
- `PARAMETER_GROUP` (VARCHAR2) – Group to which the parameter belongs.
- `PARAMETER_SCOPE` (VARCHAR2) **NOT NULL** – Scope of the parameter. Can be (H) for host global or (P) for property specific.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `HIDDEN_YN` (VARCHAR2) – This column used to determine if the parameter will display in Application Parameter form.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CHNL_CNV_PARAM_VALUES.PARAMETER_NAME **constraint** OPERA.CHNL_CNV_PARAM_NAMES.PARAMETER_NAME (confidence 0.9)