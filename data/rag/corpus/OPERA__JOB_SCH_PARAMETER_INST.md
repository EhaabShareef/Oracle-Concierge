# OPERA.JOB_SCH_PARAMETER_INST

## Columns
- `PARAM_CODE` (VARCHAR2) **NOT NULL** – Parameter code.
- `SEQ_ID` (NUMBER) **NOT NULL** – Seq id of the parameter.
- `PARAM_VALUE` (VARCHAR2) – Value of the parameter.
- `DATATYPE` (VARCHAR2) – Datatype of the parameter.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `PARENT_PARAM_CODE` (VARCHAR2) – Parameter code for parent object if any (used for refrence purpose only).
- `INACTIVE_DATE` (DATE) – Date the record was inactivated.
- `PARAM_LIST_ID` (NUMBER) **NOT NULL** – Instance of the list id.
- `LIST_CODE` (VARCHAR2) **NOT NULL** – Code of the list id.
- `PARAM_ID` (NUMBER) **NOT NULL** – Id of the record.
- `PARENT_PARAM_ID` (NUMBER) – Parent seq id.

## Synonyms
- opera (weight 4.789999999999991)