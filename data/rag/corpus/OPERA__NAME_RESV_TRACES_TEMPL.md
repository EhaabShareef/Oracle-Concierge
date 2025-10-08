# OPERA.NAME_RESV_TRACES_TEMPL

> Names reservation traces templates

## Columns
- `RESV_TRACE_TEMPL_ID` (NUMBER) **NOT NULL** – Internal resv trace template id
- `NAME_ID` (NUMBER) **NOT NULL** – Foreign key references name.name_id
- `RESORT` (VARCHAR2) **NOT NULL** – Resort for which this template is valid
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Foreign key references department.dept_id
- `TRACE_TEXT` (VARCHAR2) – Text of the trace
- `INTERNAL_NOTE` (VARCHAR2) – Internal explicative note
- `ACTION_TIME` (DATE) – Time of the day the action has to be taken
- `INACTIVE_DATE` (DATE) – Date this trace template was made inactive
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was last updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who last updated the record
- `FREQUENCY_CODE` (VARCHAR2) – Trace's frequency of posting 
- `TRACE_TIME` (DATE)
- `RESV_NAME_ID` (NUMBER)
- `GOOD_THROUGH` (DATE) – Trace template valid throug.  After this date, the trace is not used.

## Synonyms
- opera (weight 4.789999999999991)