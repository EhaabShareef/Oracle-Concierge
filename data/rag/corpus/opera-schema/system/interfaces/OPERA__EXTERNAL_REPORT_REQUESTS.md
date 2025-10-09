# OPERA.EXTERNAL_REPORT_REQUESTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `OPERA_REQUEST_ID` (NUMBER) **NOT NULL** – Generated from EXTERNAL_REPORT_REQUEST_SEQNO Sequence.
- `EXTERNAL_SYSTEM` (VARCHAR2) – External System that this report request is sent to.
- `EXTERNAL_REQUEST_ID` (VARCHAR2) – Request ID returned by the external system.
- `REPORT_TYPE` (VARCHAR2) – Type of report. For example: RATE, INVENTORY, RATE_AND_INVENTORY, PMS_CRS_COMPARE.
- `OPERA_MODULE_ID` (NUMBER) **NOT NULL** – Links to APP$_MODULES.MODULE_ID.
- `REQUEST_DATE_TIME` (DATE) **NOT NULL** – Timestamp when the Request was sent out by OPERA (OXI) to the External System.
- `REQUESTED_BY` (NUMBER) **NOT NULL** – Application user who requested the report.
- `REQUEST_STATUS` (VARCHAR2) **NOT NULL** – Possible values are: REQUESTED / COMPLETED / FAILED
- `REQUEST_ACKNOWLEDGED_DATE_TIME` (DATE) – Timestamp when the External System acknowledged the request.
- `FAILURE_REASON` (VARCHAR2) – Reason for failure, as returned by the external system.
- `RESPONSE_RECEIVED_DATE_TIME` (DATE) – Timestamp when OPERA (OXI) received the response from the External System.
- `RESPONSE_PROCESSED_DATE_TIME` (DATE) – Timestamp when the response (success/failure) was processed and stored in OPERA.
- `RESPONSE_GENERATED_DATE_TIME` (DATE) – Timestamp when the External System generated the response.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REP_CRS_RATE_INV_DATA.OPERA_REQUEST_ID **constraint** OPERA.EXTERNAL_REPORT_REQUESTS.OPERA_REQUEST_ID (confidence 0.9)
- OPERA.EXTERNAL_REPORT_REQUEST_PARAMS.OPERA_REQUEST_ID **constraint** OPERA.EXTERNAL_REPORT_REQUESTS.OPERA_REQUEST_ID (confidence 0.9)
- OPERA.REP_CRS_RATE_INV_COMPARE_DATA.OPERA_REQUEST_ID **constraint** OPERA.EXTERNAL_REPORT_REQUESTS.OPERA_REQUEST_ID (confidence 0.9)