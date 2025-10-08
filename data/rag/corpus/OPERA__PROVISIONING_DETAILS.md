# OPERA.PROVISIONING_DETAILS

> This table will contain the detail records related to Provisioning processes which are triggered from HPP.

## Columns
- `PROVISIONING_ID` (NUMBER) **NOT NULL** – The Unique ID of the current provisioning process.
- `JOB_ID` (VARCHAR2) – The job id from OPERA for the provisioning process.
- `RESORT` (VARCHAR2) – The Resort code which we are provisioning.
- `CHAIN_CODE` (VARCHAR2) – The Chain code for the Resort which we are provisioning.
- `STATUS` (VARCHAR2) – The STATUS of the Provisioning. eg: PROVISION_SUCCESS,PROVISION_INPROGRESS 
- `PROVISION_MODE` (VARCHAR2) – The Current Provisioning Mode. eg: ROLLBACK,PROVISIONING 
- `INSERT_DATE` (DATE) – The Insert Date for the Provisioning record 

## Synonyms
- opera (weight 4.789999999999991)