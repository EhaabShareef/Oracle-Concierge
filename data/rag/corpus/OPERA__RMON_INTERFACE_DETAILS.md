# OPERA.RMON_INTERFACE_DETAILS

## Columns
- `SITE_CODE` (VARCHAR2) **NOT NULL** – Identifies the Site by a unique name.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface Id of a site.
- `SUB_PROCESS_TYPE` (VARCHAR2) **NOT NULL** – Name of the sub process type e.g. UPLOAD / DOWNLOAD / FILE EXPORT / LOOKUP
- `THREAD_ID` (NUMBER) **NOT NULL** – Id to sub process when running multiple sub processes.
- `PROCESS_STATUS` (VARCHAR2) **NOT NULL** – Status of the sub process.
- `SECONDS_SINCE_UPDATE` (NUMBER) – Seconds since the last update.
- `STARTED_AT` (DATE) – Date and time started.
- `STOPPED_AT` (DATE) – Date and time stopped.
- `TERMINAL` (VARCHAR2) – Name of the terminal.
- `CAN_START_YN` (VARCHAR2) – Y indicates that it can be started.
- `CAN_STOP_YN` (VARCHAR2) – Y indicates that it can be stopped.
- `CAN_RESTART_YN` (VARCHAR2) – Y indicates that it can be restarted.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.

## Synonyms
- opera (weight 4.789999999999991)