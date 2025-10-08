# OPERA.IMP_FILE_DTL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `IMP_FILE_TYPE` (VARCHAR2) **NOT NULL** – Import File Type.
- `IMP_FILE_CODE` (VARCHAR2) **NOT NULL** – Primary Import File ID.
- `IMP_DESC` (VARCHAR2) – Description of Import.
- `IMP_CNTRL_NAME` (VARCHAR2) – Control File Name used for Import.
- `IMP_PRE_PROCESS` (VARCHAR2) – Import Pre Process.
- `IMP_PROCESS` (VARCHAR2) – Import Process.
- `INACTIVE_YN` (VARCHAR2) – Inactive Y/N.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)