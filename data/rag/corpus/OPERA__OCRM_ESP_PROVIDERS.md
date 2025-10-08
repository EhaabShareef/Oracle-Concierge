# OPERA.OCRM_ESP_PROVIDERS

## Columns
- `ESP_CODE` (VARCHAR2) **NOT NULL** – ESP (Email Service Provider) code.
- `ESP_NAME` (VARCHAR2) – Name of ESP provider.
- `ESP_DESCRIPTION` (VARCHAR2) – Description of ESP provider.
- `CAN_DELETE_YN` (VARCHAR2) – Can delete ESP provider.
- `Q_CODE` (VARCHAR2) – Name of queue code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INACTIVE_DATE` (DATE) – Inactive date of the record.
- `DEFAULT_Q_CODE` (VARCHAR2) – Default queue code from sid data.

## Synonyms
- opera (weight 4.789999999999991)