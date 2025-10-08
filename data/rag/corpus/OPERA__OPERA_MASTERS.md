# OPERA.OPERA_MASTERS

> This table stores table column definitions that require special handling, i.e. populate from a sequence, apply a code conversion.

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table name.
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column name.
- `SEQUENCE_NAME` (VARCHAR2) – Sequence name, populated if COLUMN_TYPE is SEQ.
- `REMARK` (VARCHAR2) – Additional remark.
- `EXPRESSION` (VARCHAR2) – Expression to be populated for special cases.
- `FILTER` (VARCHAR2) – Where clause.
- `REGENERATE_YN` (VARCHAR2) – Fetch a new Sequence ID during migration if 'Y', otherwise keep the same value.
- `MAPPING_EXPRESSION` (VARCHAR2) – Used to find mapping values for SID data.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – User ID who inserted the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – User ID who last updated the record.
- `ACTIVE_SINCE_SP` (VARCHAR2) – Indicates the service pack version since when this record is active.
- `ACTIVE_YN` (VARCHAR2) – Indicates if this record is active in the current service pack version.
- `COLUMN_TYPE` (VARCHAR2) **NOT NULL** – [SEQ] - Sequence, [CODE] - Mapping, [EXPRESSION] - use of an expression.

## Synonyms
- opera (weight 4.789999999999991)