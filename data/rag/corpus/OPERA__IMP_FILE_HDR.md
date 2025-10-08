# OPERA.IMP_FILE_HDR

## Columns
- `IMP_FILE_TYPE` (VARCHAR2) **NOT NULL**
- `IMP_DESC` (VARCHAR2) – Description of Import.
- `IMP_CNTRL_NAME` (VARCHAR2) – Control File Name used for Import.
- `IMP_PRE_PROCESS` (VARCHAR2) – Import Pre Process.
- `IMP_PROCESS` (VARCHAR2) – Import Process.
- `INACTIVE_YN` (VARCHAR2) – Active or not.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `USED_IN_APP` (VARCHAR2) – Comma separated list of Application codes that use the import file. [P]MS, O[R]S, etc.
- `CONFIG_MODE` (VARCHAR2) – OPERA Configuration Mode associated to the process.
- `IMP_TABLE` (VARCHAR2) – Table used for Import.

## Synonyms
- opera (weight 4.789999999999991)