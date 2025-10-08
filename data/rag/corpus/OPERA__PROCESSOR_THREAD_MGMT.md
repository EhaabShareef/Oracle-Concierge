# OPERA.PROCESSOR_THREAD_MGMT

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `THREAD_ID` (NUMBER) **NOT NULL** – Thread id used by the service application.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.

## Synonyms
- opera (weight 4.789999999999991)