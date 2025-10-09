# OPERA.TRACES

## Columns
- `SID` (NUMBER) – Serial id of the session.
- `SERIAL#` (NUMBER) – Serial number of the session.
- `CPUIO` (NUMBER) – Internal.
- `STATUS` (VARCHAR2) – Status of the trace.
- `SCHEMA` (VARCHAR2) – Schema against which trace is being put.
- `TERMINAL` (VARCHAR2) – Ternimal for which the trace is generated.
- `OPERA_MODULE` (VARCHAR2) – Module for which trace is being put.
- `OPERA_USER` (VARCHAR2) – User who is putting in the trace.
- `LOGON_TIME` (DATE) – Time when the trace was started.
- `APPLICATION` (VARCHAR2) – Application for which trace is being put.
- `COMMENTS` (VARCHAR2) – User comments.
- `START_TIME` (DATE) – Trace start time.
- `END_TIME` (DATE) – Trace end time.
- `TRACE_FILE` (VARCHAR2) – Name of the trace file generated.
- `AUDSID` (NUMBER) – AUDSID of the session that started the trace.
- `INSTANCE_ID` (NUMBER) – Instance ID to which the session belongs.
- `PARENTAUDSID` (NUMBER) – AUDSID of the Parent Session.

## Synonyms
- opera (weight 4.789999999999991)