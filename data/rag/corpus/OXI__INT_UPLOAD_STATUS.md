# OXI.INT_UPLOAD_STATUS

## Columns
- `INTERFACE` (VARCHAR2)
- `BE` (CRIS_BE_TYPE)
- `KEY_ID` (NUMBER)
- `XML_STRING` (CLOB)
- `STATUS` (VARCHAR2)
- `REMARKS` (VARCHAR2)
- `UPDATE_DATE` (DATE) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `XML_MSG_CLOB_ID` (NUMBER)
- `CRS_MSG_CLOB_ID` (NUMBER)
- `REQUEUE_COUNT` (NUMBER) **NOT NULL** – Number of requeues performed on this message due to requeue request from external system.
- `DEQUEUE_TIME` (DATE) – Time when the message was dequeued.
- `DELIVERY_TIME` (DATE) – Time when the message was delivered.
- `RESULT_TIME` (DATE) – Time when the message resulted in success or failure.
- `SYNCHRONOUS_YN` (VARCHAR2) – Indicates if this record is created from a synchronous message or an event based message.

## Synonyms
- opera (weight 4.789999999999991)