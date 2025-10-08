# OPERA.JOB_SCH_HEADER

## Columns
- `JOB_NAME_ID` (VARCHAR2) **NOT NULL** – Job ID for the process.
- `JOB_NAME` (VARCHAR2) **NOT NULL** – Name of the job.
- `JOB_NAME_TITLE` (VARCHAR2) – Display title for the job.
- `COMMAND` (VARCHAR2) – Internal use. Used for internal API's to communicate with the job.
- `COMMAND_USER` (NUMBER) – User ID that issued the command.
- `MSG_LOG_FLG` (VARCHAR2) – Type of log to be created.
- `DEBUG_LOG_LEVEL` (NUMBER) – Debug level for the job.
- `INIT_USER` (VARCHAR2) – User to initialize job session.
- `PASSWORD` (RAW) – Password to initialize job session.
- `INIT_RESORT` (VARCHAR2) – Property to initialize job session.
- `INIT_APPLICATION` (VARCHAR2) – Running application to set for job session.
- `INIT_CRO` (VARCHAR2) – CRO to initialize job session.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ACTION_TEXT` (VARCHAR2) – This attribute specifies the action of the job.
- `JOB_PROC_CODE` (VARCHAR2) – Link to job_sch_procedures.
- `RESORT_REGISTERED` (VARCHAR2) – Resort for which Job is registered.
- `CRO_REGISTERED` (VARCHAR2) – Cro for which job is registered.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code for which job is registered.
- `COMMENTS` (VARCHAR2) – Commnets of the job.
- `USER_COMMENTS` (VARCHAR2) – Comments from the user.
- `JOB_OWNER` (VARCHAR2) – Schema user where the job is run.
- `JOB_REQ_OWNER` (VARCHAR2) – Schema user who requested the job create run.
- `GLOBAL_YN` (VARCHAR2) – Indicates if it runs as global or chain specific for ASP.

## Synonyms
- opera (weight 4.789999999999991)