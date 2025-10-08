# OXI.INT_THREAD_STAT_TAB

> Thread status table for OXI/OXA processes.

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface Id
- `PROCESS_ROLE` (VARCHAR2) – Upload, download, lookup etc.
- `START_TIMESTAMP` (DATE) – Timestamp when thread was started.
- `STOP_TIMESTAMP` (DATE) – Timestamp when thread was stopped.
- `UPDATE_TIMESTAMP` (DATE) – Timestamp when status was updated by the thread.
- `MACHINE_ID` (VARCHAR2) – Virtual machine id used by the service application.
- `THREAD_ID` (VARCHAR2) – Virtual thread id used by the service application.
- `TERMINAL` (VARCHAR2) – Machine on which the process is running.
- `OS_TID` (NUMBER) – OS thread id.
- `OS_PID` (NUMBER) – OS process id of the service application.
- `COMMENTS` (VARCHAR2) – Any other meaningful information.
- `GROUP_ID` (NUMBER) – Not used. Reserved for future use.
- `INST_ID` (NUMBER)
- `SID` (NUMBER)
- `SERIAL#` (NUMBER)

## Synonyms
- opera (weight 4.789999999999991)