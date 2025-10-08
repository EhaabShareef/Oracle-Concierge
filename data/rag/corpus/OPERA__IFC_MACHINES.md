# OPERA.IFC_MACHINES

## Columns
- `ID` (NUMBER) **NOT NULL** – Unique ID for every machine.
- `PROGRAM` (VARCHAR2) **NOT NULL** – Path and name of the IFC program running on every machine.
- `CONTROLLER_PORT` (NUMBER) **NOT NULL** – Opera IFC controller (server) port for the connecting clients.
- `CONFIG_FILE` (VARCHAR2) – Name of the configuration file used by the interface.
- `VNC_PORT` (NUMBER) – VNC server port for conencting to a VNC server.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `STATUS` (VARCHAR2) – Current machine status.
- `STATUS_MSG` (VARCHAR2) – Detailed message about the current machine status.
- `CTRLVER` (VARCHAR2) – OPERA IFC Controller version.
- `DBRSTCONNINTERVAL` (VARCHAR2) – Minutes between reset connection process.
- `DBRSTCONNTIME` (VARCHAR2) – Time in minutes for idle connections.
- `LOGLEVEL` (VARCHAR2) – Logging level: ERROR, DEBUG, �
- `LOGMAX` (VARCHAR2) – Maximum size per logfile.
- `LOGPATH` (VARCHAR2) – Logfile path.
- `LOGPURGE` (VARCHAR2) – Number of days for purging logfiles.
- `OPERADB` (VARCHAR2) – Schema JDBC connection string.
- `OPERAIFCWS` (VARCHAR2) – Web Service URL.
- `RB_ROWID` (VARCHAR2) – Readerboard interface rowid.
- `SENDCFGXML_YN` (VARCHAR2) – Send config.xml to OPERA ?
- `SENDINTERVAL` (VARCHAR2) – Time in milliseconds to send message to WS.
- `USECLOB_YN` (VARCHAR2) – Send LinkPmsConf CLOB.
- `WSMAXRETRY` (VARCHAR2) – Number of retry attempts.
- `WSTIMEOUT` (VARCHAR2) – Timeout in seconds between controller and WS.
- `RBINTERVAL` (VARCHAR2) – Time interval for sending Readerboard messages.
- `CONTROLLER_STARTTIME` (VARCHAR2) – Controller Startup Time.
- `CHAIN_CODE` (VARCHAR2) – ASP Chain Code.
- `MACHINE` (VARCHAR2) **NOT NULL** – Unique machine name of the running IFC.
- `WSRETRYINTERVAL` (VARCHAR2) – Time in milliseconds for message retries.

## Synonyms
- opera (weight 4.789999999999991)