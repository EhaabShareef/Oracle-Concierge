# OPERA.QB_FIELD

> Collection of data entity fields exposed to Query Builder Application.

## Columns
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity.
- `BASE_COLUMN` (VARCHAR2) – Database column on which the data entity field is based.
- `DATA_TYPE` (VARCHAR2) – Data type of the data entity field.
- `FIELD_LOV` (VARCHAR2) – SQL script to generate a list of values for the data entity field.
- `IDX_PART_YN` (VARCHAR2) – Indicates whether the data entity field participates on an index but not as the first column.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `FIELD_LABEL` (VARCHAR2) – Display name of the data entity field.
- `FIELD_DESC` (VARCHAR2) – Description of the data entity field.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity field.
- `IDX_LEAD_YN` (VARCHAR2) – Indicates wheter the data entity field is the first column of an index.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QB_FIELD.ENTITY_NAME **constraint** OPERA.QB_ENTITY.ENTITY_NAME (confidence 0.9)