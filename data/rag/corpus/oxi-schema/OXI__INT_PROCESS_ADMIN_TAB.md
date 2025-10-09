# OXI.INT_PROCESS_ADMIN_TAB

> Administrative interface table for OXI/OXA processes.

## Columns
- `PROCESS_ROLE` (VARCHAR2) – Upload, download, lookup etc.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface Id
- `RESORT` (VARCHAR2) – Resort(s). May be null if not resort specific.
- `STATUS` (VARCHAR2) – Status of the processor. Running or stopped.
- `COMMAND` (VARCHAR2) – Administrative command. Start, stop, exit or diagnostic.
- `PROCESS_TYPE` (VARCHAR2) – NT Service or DBMS Job.
- `STATUS_UPDATE_DATE` (DATE) – Timestamp when status was updated.
- `COMMAND_UPDATE_DATE` (DATE) – Timestamp when command was updated.
- `COMMENTS` (VARCHAR2) – Any other meaningful information.
- `RETURN_VALUE` (VARCHAR2) – Possible return value for specific commands - diagnostics
- `GROUP_ID` (NUMBER) – Not used. Reserved for future use.
- `TERMINAL` (VARCHAR2) – Machine on which the process is running.
- `JOB_PROCEDURE` (VARCHAR2) – Main package name if the process is DBMS Job.
- `THREAD_COUNT` (NUMBER) **NOT NULL** – Number of threads running in the process.
- `USERNAME` (VARCHAR2) – The name of the user who issued the last command from the form

## Synonyms
- opera (weight 4.789999999999991)