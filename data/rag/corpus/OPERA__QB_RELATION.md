# OPERA.QB_RELATION

> Collection of parent-child relationships between data entities utilized by Query Builder Applilcation.

## Columns
- `ENTIRY_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity.
- `R_FIELD_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity field refered to on this entity relationship.
- `POSITION` (NUMBER) – Relative position of this field on the relationship.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity field.
- `R_ENTIRY_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity refered to on this entity relationship.

## Synonyms
- opera (weight 4.789999999999991)