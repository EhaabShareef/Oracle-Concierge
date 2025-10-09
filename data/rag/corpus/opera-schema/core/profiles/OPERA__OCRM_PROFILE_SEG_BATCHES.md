# OPERA.OCRM_PROFILE_SEG_BATCHES

## Columns
- `START_DATE` (DATE) **NOT NULL** – Date when this batch started.
- `END_DATE` (DATE) – Date when this batch ended.
- `STATUS` (VARCHAR2) – Status of the batch: BUILDING, NEW, READY, EXPORTING, COMPLETE, ERROR.
- `SEG_ID` (NUMBER) **NOT NULL** – Link to segment.
- `RECORD_COUNT` (NUMBER) – Number of records in the batch.
- `JOB_NAME_ID` (VARCHAR2) – Job name ID that created the segment.
- `INACTIVE_DATE` (DATE) – Date when segment batch was inactivated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `PARAM_LIST_ID` (NUMBER) – Parameter list ID attached to this record.
- `TASK_INST_ID` (NUMBER) – Task ID of the batch.
- `ESP_BATCH_CODE` (VARCHAR2) – Batch code for ESP.
- `SEG_BATCH_ID` (NUMBER) **NOT NULL** – Internal key for the segment batch.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_PROFILE_SEG_BATCHES.SEG_ID **constraint** OPERA.OCRM_PROFILE_SEG_HDR.SEG_ID (confidence 0.9)