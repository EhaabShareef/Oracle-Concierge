# OPERA.O2O_MAPPING_TABLE

> This table stores id mapping for Opera to Opera migration

## Columns
- `O2O_MIG_ID` (VARCHAR2) **NOT NULL** – Migration Process ID
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table Name
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column Name
- `SOURCE_ID` (NUMBER) **NOT NULL** – Source Schema Column value
- `TARGET_ID` (NUMBER) **NOT NULL** – Target Schema Column value

## Synonyms
- opera (weight 4.789999999999991)