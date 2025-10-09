# OPERA.JOB_SCH_PROCEDURES

## Columns
- `JOB_PROC_CODE` (VARCHAR2) **NOT NULL** – Job Procedure code to identify the job.
- `DISPLAY_TITLE` (VARCHAR2) **NOT NULL** – Display title for the job.
- `JOB_CREATE_MODE` (NUMBER) **NOT NULL** – Which Oracle API to create the job. Currently only 1 is used.
- `JOB_TYPE` (VARCHAR2) **NOT NULL** – Type of job to be created.
- `JOB_PROC_GROUP` (VARCHAR2) – Group for the job.
- `COMMENTS` (VARCHAR2) – Comments for this job.
- `MAX_INSTANCES` (NUMBER) – Maximum instances allowed for the job.
- `USED_IN_APP` (VARCHAR2) – This job is used for OPERA applications.
- `DEFAULT_APPLICATION` (VARCHAR2) – Default running app for the job.
- `JOB_ACTION` (VARCHAR2) – Actual code that need to be executed in the job.
- `NUMBER_OF_ARGUMENTS` (NUMBER) – Number of arguments. (future use)
- `JOB_CLASS` (VARCHAR2) – Job class. (future use)
- `PROGRAM_NAME` (VARCHAR2) – Propram name.  (future use)
- `SCHEDULE_NAME` (VARCHAR2) – Name of the schdule.  (future use)
- `EVENT_CONDITION` (VARCHAR2) – Name of the event condition.  (future use)
- `EVENT_QUEUE` (VARCHAR2) – Name of event queue.  (future use)
- `QUEUE_SPEC` (VARCHAR2) – Queue specs.  (future use)
- `REPEAT_INTERVAL` (VARCHAR2) – Default frequency of the job.
- `AUTO_RUN_EXP_HRS` (NUMBER) – Numbers of hours to auto start mandatory schedule jobs.
- `GLOBAL_YN` (VARCHAR2) – Indicates if it runs as global or chain specific for ASP.
- `MAX_INSTANCES_FLAG` (VARCHAR2) – Flag indicates how many instances are allowed per job job_proc_code (C), job_proc_group (G), name (N) or each job is unique (J).
- `AUTO_DROP_YN` (VARCHAR2) – Jobs are set to be automatically dropped by default after they complete. Setting autoDrop to FALSE causes the job to persist. Note that repeating jobs are not auto-dropped unless the job end date passes, the maximum number of runs (max_runs) is reached, or the maximum number of failures is reached (max_failures).

## Synonyms
- opera (weight 4.789999999999991)