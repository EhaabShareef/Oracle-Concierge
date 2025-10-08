# OPERA.OEDS_SERVICES

> This table stores the OEDS windows service registry.

## Columns
- `MACHINE_NAME` (VARCHAR2) **NOT NULL** – Stores the machine hostname where OEDS is installed.
- `REQUEST_ACTION` (VARCHAR2) – Requested action for the OEDS windows service.
- `REQUEST_TIMESTAMP` (DATE) – Timestamp when action requested for OEDS windows service.
- `STATUS` (VARCHAR2) **NOT NULL** – Stores the status of the OEDS windows service, e.g. INSTALLED, RUNNING, STOPPED.
- `LAST_START_DATE` (DATE) – Stores the timestamp of the last successful start of the OEDS service.
- `LAST_STOP_DATE` (DATE) – Stores the timestamp of the last successful stop of the OEDS service.
- `SERVICE_DETAILS` (VARCHAR2) **NOT NULL** – Stores details about the OEDS windows service.
- `SERVICE_GROUP` (VARCHAR2) **NOT NULL** – Stores the OEDS windows service group, e.g. OAP, HTNG, GWIZ, ADS etc.
- `SERVICE_TYPE` (VARCHAR2) – Stores the type of the OEDS windows service, e.g. INBOUND or OUTBOUND.
- `SERVICE_ERROR` (VARCHAR2) – Stores the error message generated during start or stop of the service.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SERVICE_NAME` (VARCHAR2) **NOT NULL** – Stores the OEDS windows service name.

## Synonyms
- opera (weight 4.789999999999991)