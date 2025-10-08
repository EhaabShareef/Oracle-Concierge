# OPERA.QB_ENTITY

> Collection of data entities exposed to Query Builder application.

## Columns
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – Internal name of the data entity.
- `ENTITY_LABEL` (VARCHAR2) – Display name of the data entity.
- `BASE_TABLE` (VARCHAR2) – Main database table on which this data entity is based.
- `ENTITY_ALIAS` (VARCHAR2) – Short name used to represent the data entity on query scripts.
- `ENTITY_DESC` (VARCHAR2) – Description of the data entity.
- `ORDER_BY` (NUMBER) – Sequence utilized to sort entities on the user interface.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QB_FIELD.ENTITY_NAME **constraint** OPERA.QB_ENTITY.ENTITY_NAME (confidence 0.9)