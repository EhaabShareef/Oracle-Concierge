# OPERA.JOB_SCH_TASK_Q_INST

## Columns
- `TASK_INST_ID` (NUMBER) **NOT NULL** – Instance of task list.
- `TASK_CODE` (VARCHAR2) **NOT NULL** – Task code that need to be executed.
- `Q_CODE` (VARCHAR2) **NOT NULL** – Queue code task belongs to.
- `EXECUTION_SEQ` (NUMBER) **NOT NULL** – Execution sequence of the task.
- `TASK_STATUS` (VARCHAR2) **NOT NULL** – Status of the task.
- `START_DATE` (DATE) – Start date of the task.
- `END_DATE` (DATE) – End date of the task
- `PROCESSING_MESSAGE` (VARCHAR2) – Processing message of the task
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `PARAM_LIST_ID` (NUMBER) – Instance of parameter list id.
- `INACTIVE_DATE` (DATE) – Date the record was inactivated.
- `JOB_NAME_ID` (VARCHAR2) – Last job id that processed the task.

## Synonyms
- opera (weight 4.789999999999991)