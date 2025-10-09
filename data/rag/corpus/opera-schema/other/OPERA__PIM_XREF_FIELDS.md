# OPERA.PIM_XREF_FIELDS

## Columns
- `PIM_CODE` (VARCHAR2) **NOT NULL** – Identifies the PIM system: OUTLOOK or LOTUS
- `OPERA_TYPE` (VARCHAR2) **NOT NULL** – possible values: CONTACT, ACTIVITY
- `OPERA_TABLE` (VARCHAR2) **NOT NULL** – Opera Table Name
- `OPERA_FIELD` (VARCHAR2) **NOT NULL** – Opera Field Name
- `PIM_FIELD` (VARCHAR2) **NOT NULL** – PIM Field Name
- `PK_FIELD` (VARCHAR2) **NOT NULL** – Primary Field Name
- `UPDATE_TABLE` (VARCHAR2)
- `UPDATE_FIELD` (VARCHAR2)
- `VERSION` (VARCHAR2) – OPERA version including e-patch level.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `FIELD_DATATYPE` (VARCHAR2)
- `ORDER_BY` (NUMBER) – Order of the columns for building the dynamic query
- `UPDATE_PK_FIELD` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)