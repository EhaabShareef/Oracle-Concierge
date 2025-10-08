# OPERA.OPERA_DEPENDENCIES

> This table stores all column dependencies, as well as foreign keys that are not explicitly recorded and used by the application.

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table name.
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column name.
- `PARENT_TABLE_NAME` (VARCHAR2) **NOT NULL** – Parent table name.
- `PARENT_COLUMN_NAME` (VARCHAR2) **NOT NULL** – Parent column name.
- `FILTER` (VARCHAR2) – Where clause.
- `FOREIGN_KEY_YN` (VARCHAR2) – Is the parent column part of a foreign key
- `REMARK` (VARCHAR2) – Additional remark.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The User ID who inserted the record.
- `UPDATE_USER` (NUMBER) – User ID who last updated the record.
- `ACTIVE_YN` (VARCHAR2) – Indicates if this record is active in the current service pack version.
- `UPDATE_DATE` (DATE) – The date the record was last updated.
- `ACTIVE_SINCE_SP` (VARCHAR2) – Indicates the service pack version since when this record is active.

## Synonyms
- opera (weight 4.789999999999991)