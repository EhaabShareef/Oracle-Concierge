# OPERA.LAPTOP$DOWNLOAD_FILES

## Columns
- `FILE_ID` (NUMBER) **NOT NULL** – File ID
- `FILE_NAME` (VARCHAR2) **NOT NULL** – File Name
- `FILE_CONTENTS` (BLOB) – File Content stored in Database
- `FILE_USAGE` (VARCHAR2) – File Usage
- `SREP_ID` (NUMBER) – Salesmanager/Employee ID
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)