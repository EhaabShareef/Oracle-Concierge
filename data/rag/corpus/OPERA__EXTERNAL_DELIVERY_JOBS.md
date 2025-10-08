# OPERA.EXTERNAL_DELIVERY_JOBS

## Columns
- `JOB_ID` (NUMBER) **NOT NULL** – Primary key.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain that this job is linked to.
- `ENDPOINT_ID` (VARCHAR2) **NOT NULL** – Name of the OSB Endpoint.
- `CONTENT_SOURCE_TYPE` (VARCHAR2) **NOT NULL** – Source type of the payload (URL, EXP_TEMP_DATA).
- `CONTENT_SOURCE_ID` (VARCHAR2) **NOT NULL** – Source ID: file URL or EXP_DATA_ID depending on source type.
- `JOB_STATUS_CODE` (VARCHAR2) **NOT NULL** – Status of the job (PENDING, PROCESSING, COMPLETED, FAILED).
- `JOB_STATUS_TEXT` (VARCHAR2) – Status message in case of failure.
- `JOB_CREATED_BY` (NUMBER) **NOT NULL** – ID of the OPERA application user that initially submitted the job.
- `JOB_CREATED_DATETIME` (DATE) **NOT NULL** – Date/Time when the job was initially submitted.
- `JOB_UPDATED_BY` (NUMBER) – ID of the OPERA application user that last updated the job.
- `STATUS_UPDATE_SEQ_NO` (NUMBER) – Sequence number of the parent record of the delivery request. Used for status updates in tables such as EXP_DATA_FILE, REPORT_DESTINATIONS.
- `JOB_PROCESSING_END_DATETIME` (DATE) – Date/Time when the job was marked as either COMPLETED, PENDING or FAILED.
- `TARGET_FILE_NAME` (VARCHAR2) – File name of the payload on the target system.
- `JOB_UPDATED_DATETIME` (DATE) – Date/Time representing the most recent update done to this record for any reason.
- `JOB_PROCESSING_START_DATETIME` (DATE) – Date/Time when the job was picked up for processing during the most recent attempt.
- `JOB_FAIL_COUNT` (NUMBER) – How often a job has failed before reaching the number of max. attempts.
- `STATUS_UPDATE_ID` (VARCHAR2) – ID pointing to the parent record of the delivery request. Used for status updates in tables such as EXP_DATA_FILE, REPORT_DESTINATIONS, EXP_FILE_DELIVERY.

## Synonyms
- opera (weight 4.789999999999991)