# OPERA.FISCAL_BE_UPLOAD_STATUS

## Columns
- `REQUEUE_COUNT` (NUMBER) – Requeue count. Future use.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request ID.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `INTERFACE` (VARCHAR2) **NOT NULL** – Interface.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type: e.g. NEW POSTING WITH GENERATES.
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Module Name: e.g. CASHIERING.
- `PARENT_ACTION_INSTANCE_ID` (NUMBER) – Parent Action Instance ID, currently we are storing this for Split and Transfer.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the message.
- `REMARKS` (VARCHAR2) – Remarks for the request.
- `RESPONSE_ID` (VARCHAR2) – Response ID.
- `RESPONSE_ID1` (VARCHAR2) – Response ID to store other values coming as part of the response.
- `RESPONSE_ID2` (VARCHAR2) – Response ID to store other values coming as part of the response.
- `RESPONSE_ID3` (VARCHAR2) – Response ID to store other values coming as part of the response.
- `RESPONSE_ID4` (VARCHAR2) – Response ID to store other values coming as part of the response.
- `RESPONSE_ID5` (VARCHAR2) – Response ID to store other values coming as part of the response.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `PRIMARY_KEY` (VARCHAR2) – This is the primary key related to the action that generated the Business Event. Example: resv_name_id,name_id,trx_no
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `DELIVERY_TIME` (DATE) – Delivery time. Future use.
- `RESULT_TIME` (DATE) – Result time. Future use.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Action Instance ID, currently the transaction number will be stored.
- `DEQUEUE_TIME` (DATE) – Dequeue time. Future use.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)