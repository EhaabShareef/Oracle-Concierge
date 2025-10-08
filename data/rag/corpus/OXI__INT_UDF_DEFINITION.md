# OXI.INT_UDF_DEFINITION

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL**
- `PROFILE_TYPE` (VARCHAR2) **NOT NULL**
- `PMS_TABLE` (VARCHAR2) **NOT NULL**
- `PMS_COLUMN` (VARCHAR2) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `ACTIVE_YN` (CHAR) **NOT NULL**
- `PMS_RESORT` (VARCHAR2)
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Name of the module to which this rule is applicable
- `IFC_CREATED_YN` (CHAR) **NOT NULL** – Whether this record is created by interface or not. Interface created records won't be user editable.
- `EXT_FIELD_NAME` (VARCHAR2) – Name of the field known to the external systems. Used primarily by OG.

## Synonyms
- opera (weight 4.789999999999991)