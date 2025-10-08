# OPERA.REPORTS

## Columns
- `REPORT_NAME` (VARCHAR2) **NOT NULL** – Report Name.
- `REPORT_DESCRIPTION` (VARCHAR2) – Report Description.
- `REPORT_TYPE` (VARCHAR2) – Not Used.
- `DESTINATION` (VARCHAR2) – Output Destination.
- `INSERT_DATE` (DATE) – Date and time this record was created.
- `PARAMS` (OPERA_SRW_PARAMLIST) – Parameter List.
- `GATEWAY` (VARCHAR2) – Gateway URL.
- `SERVER` (VARCHAR2) – Report Server Name.
- `STATION_ID` (VARCHAR2) – ID of the Station/Terminal that submitted the Report.
- `SCHEDULED` (VARCHAR2) – Report Scheduled Y/N.
- `FORMAT` (VARCHAR2) – Output Format.
- `TITLE` (VARCHAR2) – Title used for E-mails.
- `REPORT_URL` (VARCHAR2) – URL submitted to Report Servlate.
- `REPORT_ID` (VARCHAR2) **NOT NULL** – Report ID ( FRM_SID )
- `OWNER` (VARCHAR2) – User Name who submitted/scheduled the report.
- `RESORT` (VARCHAR2) – The initialized Property at the time when the report was started.
- `MODULE_ID` (NUMBER) – Report Module ID.
- `REPORT_STATUS` (VARCHAR2) – Report Status.
- `DOWNLOAD_TIME` (NUMBER) – Number of seconds to download the report output to the client.
- `PRINTSPOOL_TIME` (NUMBER) – Number of seconds to spool the report.
- `FINISHED` (DATE) – Timestamp when the report request is completed.
- `QUEUE_TIME` (NUMBER) – Number of seconds to queue the report.
- `REPORT_TIME` (NUMBER) – Number of seconds for the report creation.
- `STATUS_CODE` (NUMBER) – Return status from the report engine.
- `INVOKE_TIME` (NUMBER) – The time between the report request is received in util_gen.pll until the OperaPrint servlet starts processing.
- `DOWNLOAD_BEGIN_DATE` (DATE) – The date/time when the report output starts downloading to the client.
- `DOWNLOAD_END_DATE` (DATE) – The date/time when the report output completed downloading to the client.
- `PRINTSPOOL_BEGIN_DATE` (DATE) – The date/time when the report spooling started.
- `PRINTSPOOL_END_DATE` (DATE) – The date/time when the report spooling completed.
- `INVOKE_BEGIN_DATE` (DATE) – The date/time when a report is received in UTIL_GEN.PLL.
- `INVOKE_END_DATE` (DATE) – The date/time when the OperaPrint servlet starts processing the report.
- `QUEUE_BEGIN_DATE` (DATE) – The date/time when the report has been placed in the queue.
- `QUEUE_END_DATE` (DATE) – The date/time when the report has been removed from the queue.
- `REPORT_BEGIN_DATE` (DATE) – The date/time when the report has been requested.
- `REPORT_END_DATE` (DATE) – The date/time when the report has been created.
- `DEBUG` (VARCHAR2) – Debug Mode Active.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_USER` (NUMBER) – User ID that created this record.
- `DISTRIBUTION_LIST` (OPERA_SRW_PARAMLIST) – Distribution List.
- `BATCH_NO` (NUMBER) – This column indicates batch number of this report. All reports with same batch number are part of one batch job. After report is picked up by servlet it will make batch number to negative.

## Synonyms
- opera (weight 4.789999999999991)