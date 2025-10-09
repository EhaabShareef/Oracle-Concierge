# OPERA.O2O_TAB_COLUMNS

> This table stores opera table columns which needs special consideration during Opera to Opera Migration

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table Name
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column Name
- `EXPRESSION` (VARCHAR2) – oracle_seq.nextval / function returning the sequence value
- `DEFAULT_VALUE` (VARCHAR2) – Default value if it is a new column.
- `RESORT_COLUMN_YN` (VARCHAR2) – Indicates this column stores Property Code indicating Property ownership or the record.
- `MAPPING_YN` (VARCHAR2) – Indicate whether mapping is required for the id column for later use in migration.

## Synonyms
- opera (weight 4.789999999999991)