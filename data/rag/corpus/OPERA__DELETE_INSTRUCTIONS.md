# OPERA.DELETE_INSTRUCTIONS

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Database Table Name.
- `FILTER` (VARCHAR2) – WHERE-clause or condition to apply while deleting rows.
- `ORDER_BY` (NUMBER) – Processing order.
- `DELETE_YN` (VARCHAR2) – Delete rows from the table?
- `ACTIVE_YN` (VARCHAR2) – Table exists in the database schema?
- `DELETE_TYPE` (VARCHAR2) **NOT NULL** – Table row scope: [P]roperty, ASP [C]hain, [N]-Profile, [U]ser, data model [V]ersion.
- `IS_CONFIG` (VARCHAR2) – This identified the Opera configuration tables with Flag Y/N
- `SCHEMA_TYPE` (VARCHAR2) – The schema these instructions are applicable to, possible values: NULL for OPERA schema, OXI or OIW.

## Synonyms
- opera (weight 4.789999999999991)