# OPERA.INSTANCE_DISTRIBUTION

## Columns
- `INST_ID` (NUMBER) **NOT NULL** – Instance ID.
- `FP_INSTANCES` (NUMBER) – Number of forecast processors per instance.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that modified this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was modified.
- `FORCE_INSTANCE_USE` (VARCHAR2) – Used to decide whether to use FORCE option when submitting a job for forecast processor.
- `PROCESSOR_TYPE` (VARCHAR2) **NOT NULL** – Processor type: [FP] Forecast,  [CO] Check out processor.

## Synonyms
- opera (weight 4.789999999999991)