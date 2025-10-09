# OPERA.OCRM_PROFILE_SEG_HDR

## Columns
- `SEG_ID` (NUMBER) **NOT NULL** – Internal key for the segment.
- `SEG_CODE` (VARCHAR2) **NOT NULL** – User defined code.
- `SEG_DESC` (VARCHAR2)
- `SEG_SOURCE_TYPE` (VARCHAR2) **NOT NULL** – Type of segment.
- `RESORT` (VARCHAR2) **NOT NULL** – Property the job belong to.
- `JOB_NAME_ID` (VARCHAR2) – Job name id for the segment.
- `ACTION_TEXT` (VARCHAR2) – Action text for the job.
- `REPEAT_INTERVAL` (VARCHAR2) – Time interval for the job.
- `TIMES_EXEC` (NUMBER)
- `INACTIVE_DATE` (DATE) – Date when segment was inactivated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DYN_CODE_ID` (VARCHAR2)
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_PROFILE_SEG_BATCHES.SEG_ID **constraint** OPERA.OCRM_PROFILE_SEG_HDR.SEG_ID (confidence 0.9)
- OPERA.OCRM_CAMPAIGNS.SEG_ID **constraint** OPERA.OCRM_PROFILE_SEG_HDR.SEG_ID (confidence 0.9)