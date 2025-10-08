# OPERA.FOLIO_PURGE_LOG

## Columns
- `PURGE_DATE` (DATE) – Date the folio records were purged
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belong to
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table Name where an error occured during the purge process
- `RESV_NAME_ID` (NUMBER) – Reservation Name ID of the guest that had an error during the purge process
- `NAME_ID` (NUMBER) **NOT NULL** – Guest Profile ID that had an error during the purge process
- `ERROR_MSG` (VARCHAR2) – Error message relating to the attempted SQL statement
- `LOG_ACTION` (VARCHAR2) **NOT NULL** – Record type identifier:  ERROR or LOG
- `ROWS_PURGED` (NUMBER) – Number of rows purged for this guest profile

## Synonyms
- opera (weight 4.789999999999991)