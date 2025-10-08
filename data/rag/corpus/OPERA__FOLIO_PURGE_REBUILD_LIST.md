# OPERA.FOLIO_PURGE_REBUILD_LIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Name of table selected by index rebuild utility or has been processed by full purge.
- `ROWS_PURGED` (NUMBER) – Number of rows purged from this table during the full purge process.
- `PURGE_DATE` (DATE) – Date when rows were removed from this table by the full purge process.
- `REBUILD_FLAG` (VARCHAR2) – Table selected for index rebuild.

## Synonyms
- opera (weight 4.789999999999991)