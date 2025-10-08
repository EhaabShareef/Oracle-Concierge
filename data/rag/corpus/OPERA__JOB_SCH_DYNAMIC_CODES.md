# OPERA.JOB_SCH_DYNAMIC_CODES

## Columns
- `DYN_CODE_ID` (VARCHAR2) **NOT NULL** – Id for the record.
- `PROCEDURE_NAME` (VARCHAR2) – Name of the dynamic procedure or code.
- `PROCEDURE_DESC` (VARCHAR2) – Description of the dynamic code.
- `PROCEDURE_TYPE` (VARCHAR2) – Type of procedure.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `LIST_CODE` (VARCHAR2) – List of parameters associated with the code.
- `CAN_DELETE_YN` (VARCHAR2) – Can delete record Y/N.
- `XML_TEXT` (CLOB) – XML representation of the code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `CODE_TEXT` (CLOB) – Text of the code.
- `INSERT_USER` (NUMBER) – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)