# OPERA.O2H_MASTERS

## Columns
- `MAP_ID` (NUMBER) **NOT NULL** – Interal unique ID.
- `MIGRATION_ID` (VARCHAR2) **NOT NULL** – Migration ID relates to O2H_MIGRATIONS table.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table Name.
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column Name.
- `COLUMN_TYPE` (VARCHAR2) – [SEQ] - Sequence, [CODE] - Mapping, [EXPRESSION] - use of an expression.
- `SEQUENCE_NAME` (VARCHAR2) – Sequence name.
- `REMARK` (VARCHAR2) – Additional remark.
- `EXPRESSION` (VARCHAR2) – Expression to be populated for special cases.
- `FILTER` (VARCHAR2) – WHERE clause.
- `MAPPING_EXPRESSION` (VARCHAR2) – Used to find mapping values for SID data.
- `REGENERATE_YN` (VARCHAR2) – Generate mapping values during migration if "Y", otherwise keep the same value.

## Synonyms
- opera (weight 4.789999999999991)