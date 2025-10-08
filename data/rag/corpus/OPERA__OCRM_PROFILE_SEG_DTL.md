# OPERA.OCRM_PROFILE_SEG_DTL

## Columns
- `OCRM_PROFILE_ID` (NUMBER) – Link to profile id for OCRM.
- `ESP_RECORD_LOCATOR` (VARCHAR2) – Record Locator for ESP.
- `TARGET_EMAIL` (VARCHAR2) – Email address of target profile
- `INDEX_EMAIL` (VARCHAR2) – Index column for the email address.
- `TEMPLATE_CODE` (VARCHAR2) – Template code to apply for E-mail.
- `LANGUAGE_CODE` (VARCHAR2) – Language code in which the email needs to go.
- `SEND_TO_ESP_STATUS_FLG` (VARCHAR2) – Status flag to indicate if the record is send to ESP or not.
- `SEND_TO_ESP_PROCESS_MSG` (VARCHAR2) – Processing message while sending the message to ESP.
- `ESP_REPLY_STATUS` (VARCHAR2) – Status flag to indicate if the record is received a reply from ESP or not.
- `ESP_REPLY_DATE` (DATE) – Date when the status was received from ESP.
- `INACTIVE_DATE` (DATE) – Date when segment batch record was inactivated.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `PARAM_LIST_ID` (NUMBER) – Parameter list id attached to this record.
- `RECORD_LOCATOR` (VARCHAR2) – Key to locate the record from ESP.
- `TARGET_EMAIL_FORMAT_TYPE` (VARCHAR2) – Format type for the email(TEXT, HTML).
- `RECORD_ID` (NUMBER) **NOT NULL** – Primary Key for the record.
- `SEG_BATCH_ID` (NUMBER) **NOT NULL** – Internal key for the segment batch.

## Synonyms
- opera (weight 4.789999999999991)