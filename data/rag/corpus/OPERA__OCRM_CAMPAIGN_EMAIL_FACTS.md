# OPERA.OCRM_CAMPAIGN_EMAIL_FACTS

## Columns
- `FACT_REC_ID` (NUMBER) **NOT NULL** – Record id to identify email fact record.
- `DATE_ID` (NUMBER) **NOT NULL** – Date id is the identifies time period for the recorded period.
- `CAMPAIGN_ID` (NUMBER) – Campaign id the key for the record.
- `SEG_BATCH_ID` (NUMBER) – Internal key for the segment batch.
- `OCRM_PROFILE_ID` (NUMBER) – Link to OCRM profile id.
- `RECORD_LOCATOR` (VARCHAR2) – Key to locate the record from ESP.
- `DATA_SOURCE` (VARCHAR2) – Data is actual data or computed data.
- `EMAIL_SEND` (NUMBER)
- `OPEN_EMAIL` (NUMBER)
- `CLICKS_ON_EMAIL` (NUMBER)
- `BOUNCE` (NUMBER) – Email bounce.
- `SOFT_BOUNCE` (NUMBER)
- `HARD_BOUNCE` (NUMBER)
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)