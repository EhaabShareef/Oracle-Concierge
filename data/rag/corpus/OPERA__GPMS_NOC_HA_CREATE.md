# OPERA.GPMS_NOC_HA_CREATE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE) **NOT NULL**
- `LEGACY_NO` (VARCHAR2) **NOT NULL**
- `CI_FOLIO_RECORD_ID` (VARCHAR2)
- `OPPORTUNITY_ID` (VARCHAR2)
- `PAYMENT_METHOD` (VARCHAR2)
- `PM_NAME` (VARCHAR2)
- `CONTACT_NAME` (VARCHAR2)
- `COMPANY_AGENT_CT` (VARCHAR2)
- `ACCOUNT_NAME` (VARCHAR2)
- `ADDRESS_TYPE` (VARCHAR2)
- `ACC_ADDRESS_1` (VARCHAR2)
- `ACC_ADDRESS_2` (VARCHAR2)
- `ACC_CITY` (VARCHAR2)
- `ACC_STATE` (VARCHAR2)
- `ACC_POSTAL_CODE` (VARCHAR2)
- `ACC_COUNTRY` (VARCHAR2)
- `PHONE_TYPE` (VARCHAR2)
- `ACC_PHONE_NO` (VARCHAR2)
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.
- `CI_ACC_NO` (VARCHAR2)
- `SALES_MGR_NAME` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)