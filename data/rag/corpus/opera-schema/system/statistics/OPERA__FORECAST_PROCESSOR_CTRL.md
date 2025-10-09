# OPERA.FORECAST_PROCESSOR_CTRL

## Columns
- `FP_SEQ` (NUMBER) **NOT NULL** – Unique ID of forecast processor instance.
- `FP_SID` (NUMBER) – Session ID of forecast processor instance.
- `FP_SCHEMA` (VARCHAR2) – Schema name where forecast processor instance is running.
- `FP_SOURCE_SCHEMA` (VARCHAR2) – Source Schema name for forecast processor instance.
- `STARTUP_TIME` (DATE) – Time when forecast processor instance started.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that modified this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was modified.
- `FP_COMMAND` (VARCHAR2) – Command for forecast processor instance e.g. STOP.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `FP_INST_ID` (NUMBER) – Instance ID where forecast processor instance is running (multi-instance DB).
- `SHUTDOWN_TIME` (DATE) – Time when forecast processor instance stopped.
- `NR_PROCESSED_MSG` (NUMBER) – Total Number of messages processed by forecast processor instance.

## Synonyms
- opera (weight 4.789999999999991)