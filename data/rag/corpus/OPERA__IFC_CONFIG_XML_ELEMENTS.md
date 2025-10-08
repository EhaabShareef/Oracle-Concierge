# OPERA.IFC_CONFIG_XML_ELEMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Name of the XML Resort.
- `IFC_CTRL_ID` (NUMBER) **NOT NULL** – Row_id from IFC_CTRL.
- `ELEMENT` (VARCHAR2) **NOT NULL** – Name of the XML element.
- `ATTRIBUTE` (VARCHAR2) – XML Element attribute
- `ATTRIB_VALUE` (VARCHAR2) – Value of the attribute.
- `DATA_TYPE` (VARCHAR2) – data type of the value.
- `PARENT_ID` (NUMBER) **NOT NULL** – Parent id mapped to config id.
- `TOOLTIP_TEXT` (VARCHAR2) – Hint text of the elements.
- `DISPLAY_YN` (VARCHAR2) – Y if the attribute needs to be shown to all, otherwise N.
- `INSERT_DATE` (DATE) – Date the record was created.
- `UPDATE_DATE` (DATE) – Date the record was updated.
- `ELEMENT_TAG` (VARCHAR2) **NOT NULL** – Tag name for the XML element.
- `INSERT_USER` (NUMBER) **NOT NULL** – User inserting the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User updating the record.
- `ATTRIBUTE_TYPE` (NUMBER) – Determines the type of attribute. The value is bit specific.
- `CONFIG_ID` (NUMBER) **NOT NULL** – Reference to IFC_CONFIG_XML_ELEMENTS.CONFIG_ID

## Synonyms
- opera (weight 4.789999999999991)