# OPERA.CHANGE_RESORT_LOG

## Columns
- `TABLE_NAME` (VARCHAR2) – Table failed name
- `CONSTRAINT_NAME` (VARCHAR2) – Name of the constraint error
- `TRIGGER_NAME` (VARCHAR2) – Name of the trigger error
- `COLUMN_NAME` (VARCHAR2) – Name of the column error
- `INTENDED_ACTION` (VARCHAR2) – Intended action Y/N
- `ACTION_RESULT` (VARCHAR2) – Result of the action
- `ERROR_CODE` (VARCHAR2) – Error code
- `ERROR_MESSAGE` (VARCHAR2) – Error message
- `INSERT_DATE` (DATE) – Date this record was created.
- `SEQUENCE_NUMBER` (NUMBER) – Sequence of Events.
- `FROM_RESORT` (VARCHAR2) – Old Property Code.
- `TO_RESORT` (VARCHAR2) – New Property Code.
- `SUCCESS_YN` (VARCHAR2) – Success Indicator.

## Synonyms
- opera (weight 4.789999999999991)