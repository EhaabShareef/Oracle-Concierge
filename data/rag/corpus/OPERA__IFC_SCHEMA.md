# OPERA.IFC_SCHEMA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ROW_ID` (NUMBER) – Row_id number from ifc_ctrl.
- `DBF_LOGO` (VARCHAR2) – Database name.
- `SCHEMA_NAME` (VARCHAR2) – Schema file name.
- `ACTION_NAME` (VARCHAR2) – Action name used in the xml instance file.
- `SCHEMA` (CLOB) – XML Schema received from IFC.
- `ATTRIBUTES` (IFC_ATTR) – Array of Attributes in the schema.
- `ATTR_COUNT` (NUMBER) – Number of attributes in the schema file.
- `INSERT_DATE` (DATE) – Date the schema was created.
- `UPDATE_DATE` (DATE) – Date the schema was updated.
- `ATTR_USE` (IFC_ATTR_USE) – Array of flag indicating the usage of the Attributes in the schema.

## Synonyms
- opera (weight 4.789999999999991)