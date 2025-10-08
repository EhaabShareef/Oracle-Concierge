# OPERA.TRANSACTION$TABLES

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table Name
- `TABLE_OWNER` (VARCHAR2) – Table Owner
- `DOWNLOAD_TYPE` (VARCHAR2) **NOT NULL** – Download Type: DYNAMIC or STATIC
- `UPLOAD_YN` (VARCHAR2) – Upload Data ?
- `MODULE_NAME` (VARCHAR2) – Module Name can be CONTACT / BOOKING / BPROFILE / LEAD / EVENT / RESERVATION.
- `UPLOAD_SEQ` (NUMBER) – Sequence in which table should be uploaded
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `COLUMN_LIST` (VARCHAR2) – Column List
- `WHERE_CLAUSE` (VARCHAR2) – Where Clause
- `UPDATE_WHERECLAUSE` (VARCHAR2) – Where Clause for Update
- `UPDATE_SETSTRING1` (VARCHAR2) – Set command for Update
- `UPDATE_SETSTRING2` (VARCHAR2) – Set command for Update
- `INSERT_COLLIST` (VARCHAR2) – Not used
- `INSERT_COLVALUES1` (VARCHAR2) – Not used
- `INSERT_COLVALUES2` (VARCHAR2) – Not used
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `PK_COLUMN` (VARCHAR2) – Primary Key Column
- `INSERT_DATE` (DATE) – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)