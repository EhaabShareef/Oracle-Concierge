# OPERA.OPERA_TABLES

> This table stores the OPERA table list used for O2O migration.

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – OPERA Table Name.
- `TABLE_SCOPE` (VARCHAR2) **NOT NULL** – [G]lobal, [CH] - ASP chain code, [P]roperty, [PD] - Property Detail, [C]RO, [S]ID pre-populated
- `TABLE_TYPE` (VARCHAR2) **NOT NULL** – [C]onfiguration, [T]ransactional, [TMP] - Temporary, [L]og, [U]ser, [O]ther
- `MIGRATE_YN` (VARCHAR2) **NOT NULL** – Should the table be included in the migration? (Y or N)
- `FILTER` (VARCHAR2) – Where clause.
- `REMARK` (VARCHAR2) – Additional remark.
- `OWNER` (VARCHAR2) – Person who provided the information.
- `MODULE` (VARCHAR2) – Application area.
- `ORDER_BY` (NUMBER) – Migration processing order, will be populated automatically.
- `PRIMARY_KEY` (VARCHAR2) – Unique index columns, will be populated automatically.
- `UPDATE_USER` (NUMBER) – User ID who last updated the record.
- `ACTIVE_SINCE_SP` (VARCHAR2) – Indicates the service pack version since when this record is active.
- `ACTIVE_YN` (VARCHAR2) – Indicates if this record is active in the current service pack version.
- `SCHEMA_TYPE` (VARCHAR2) – Schema type where the table resides (OPERA,OXI,OIW).
- `INSERT_USER` (NUMBER) – User ID who inserted the record.
- `UPDATE_DATE` (DATE) – Date record was last updated.
- `INSERT_DATE` (DATE) – Date record was inserted.
- `DOWNTIME_FILTER` (VARCHAR2) – Filter to apply during the DOWNTIME phase.

## Synonyms
- opera (weight 4.789999999999991)