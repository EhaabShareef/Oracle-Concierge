# OPERA.ERROR_LOG

## Columns
- `RUN_DATE` (DATE) – The Business Date on which this Error Information was logged into this table.
- `PROGRAM_NAME` (VARCHAR2) – The Name of the program which encountered the error.
- `REMARKS` (VARCHAR2) – Any additional information that the program would want to log.
- `INSERT_USER` (NUMBER) – The user that created the record
- `ACTION` (VARCHAR2) – Type of action
- `FROM_RESORT` (VARCHAR2) – Property the action was originated
- `ORDER_BY` (NUMBER) – Ordering Sequence.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `ERROR_CODE` (VARCHAR2) – Internal Error Number that the Program assigned, when this error condition was encountered. Used to locate the place in the code where the error occured.
- `ERROR_TEXT` (VARCHAR2) – Descriptive text explaining the nature of the error that was encountered. Could be Oracle's Error Message or a program's own error message.

## Synonyms
- opera (weight 4.789999999999991)