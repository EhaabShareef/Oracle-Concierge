# OPERA.OEDS_REQUEST_LOG_SUMMARY

## Columns
- `REQUEST_DATE` (DATE) **NOT NULL** – Request Date.
- `PROCESS_HOUR` (NUMBER) **NOT NULL** – Process time for the request hourly basis.
- `REQUEST_TYPE` (VARCHAR2) **NOT NULL** – Request Type.
- `TOTAL_OWS_SUCCESS_REQUEST` (NUMBER) **NOT NULL** – Total OWS success request for hour.
- `TOTAL_OWS_FAIL_REQUEST` (NUMBER) **NOT NULL** – Total ows fail request for hour.
- `TOTAL_OWS_TIME` (NUMBER) **NOT NULL** – Total Time for all OWS request.
- `TOTAL_GDS_SUCCESS_REQUEST` (NUMBER) **NOT NULL** – Total GDS success request for hour.
- `TOTAL_GDS_FAIL_REQUEST` (NUMBER) **NOT NULL** – Total GDS fail request for hour.
- `TOTAL_GDS_TIME` (NUMBER) **NOT NULL** – Total Time for all GDS request.
- `TOTAL_ADS_SUCCESS_REQUEST` (NUMBER) **NOT NULL** – Total ADS success request for hour.
- `TOTAL_ADS_FAIL_REQUEST` (NUMBER) **NOT NULL** – Total ADS fail request for hour.
- `TOTAL_ADS_TIME` (NUMBER) **NOT NULL** – Total ADS Time for all request.
- `TOTAL_UI_SUCCESS_REQUEST` (NUMBER) **NOT NULL** – Total UI success request for hour.
- `TOTAL_UI_FAIL_REQUEST` (NUMBER) **NOT NULL** – Total UI fail request for hour.
- `TOTAL_UI_TIME` (NUMBER) **NOT NULL** – Total Time for UI all request.
- `MACHINE_NAME` (VARCHAR2) **NOT NULL** – Name of the machine where oap utility service is installed.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)