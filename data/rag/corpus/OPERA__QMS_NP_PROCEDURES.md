# OPERA.QMS_NP_PROCEDURES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PROCEDURE_SEQ` (NUMBER) **NOT NULL** – Internal Seq No.  for each Night process job that is being run
- `PROCEDURE_NAME` (VARCHAR2) **NOT NULL** – Name of the Night process procedure
- `PROCEDURE_DESCRIPTION` (VARCHAR2) – Purpose of the procedure to be run
- `CREATED_DATE` (DATE) **NOT NULL** – Date this record created
- `CREATED_BY` (NUMBER) **NOT NULL** – User who created this record
- `UPDATED_DATE` (DATE) – Date this record was updated
- `UPDATED_BY` (NUMBER) – User who updated this record
- `EXECUTE_TODAY` (VARCHAR2) – Whether this procedure was run today or not.
- `EXECUTED_DATE` (DATE) – Last executed date
- `EXECUTED_BY` (NUMBER) – Executed by the user
- `TO_BE_LOGGED` (VARCHAR2) – Future functionality purpose
- `LOG_FILE` (VARCHAR2) – Future functionality purpose
- `STATUS` (VARCHAR2) – Status of the Night process job (Successfully Completed,Failed.)

## Synonyms
- opera (weight 4.789999999999991)