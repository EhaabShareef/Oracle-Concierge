# OPERA.OEDS_REQUEST_LOG

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request Id.
- `REQUEST_DATE` (DATE) **NOT NULL** – Request Date.
- `REQUEST_PROCESS_TIME` (NUMBER) – Request total process time.
- `REQUEST_DB_TIME` (NUMBER) – Request total database time.
- `MACHINE_NAME` (VARCHAR2) **NOT NULL** – Name of the machine where oap utility service is installed.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `REQUEST_TYPE` (VARCHAR2) **NOT NULL** – Request name.
- `PROCESS_HOUR` (NUMBER) **NOT NULL** – Request process hour.
- `REQUEST_SOURCE` (VARCHAR2) **NOT NULL** – Request source.
- `REQUEST_STATUS` (VARCHAR2) – Request status fail or success.

## Synonyms
- opera (weight 4.789999999999991)