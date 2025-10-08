# OPERA.SC_SYNC

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Remote property where the synchronization record is generated.
- `SYNC_ID` (NUMBER) **NOT NULL** – Sequence ID to identify matching remote/central records.
- `INSERT_DATE` (DATE) – Date when the last change configuration change was made.
- `TABLE_NAME` (VARCHAR2) – Table name that requires synchronization.
- `ACTION` (VARCHAR2) – Action Type: SEND_INSERT, SEND_UPDATE, SEND_DELETE, GOT_INSERTED, GOT_UPDATED, GOT_DELETED, ERROR, WARNING
- `LOG_TXT` (VARCHAR2) – Stores SQL errors, table information, etc.
- `SYNC_DATE` (TIMESTAMP(6)) – Date when the record was synchronized successfully.
- `SYNC_USER` (NUMBER) – The user that initiated the synchronization.
- `INSERT_USER` (NUMBER) – User that made the last configuration change.
- `TABLE_ROWID` (ROWID) – Affected table row that was processed during the synchronization.

## Synonyms
- opera (weight 4.789999999999991)