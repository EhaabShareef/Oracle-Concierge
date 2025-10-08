# OXI.INT_AIB_PROCESS_STAT

> Table to store the AIB Process Parameters & Status 

## Columns
- `PROCESS_ID` (NUMBER) **NOT NULL** – the message_id on the status screen and the link for request & response messages
- `MODULE` (VARCHAR2) **NOT NULL** –  AIB Request or Response
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** –  AIB Request or Response for Reservation/Blocks 
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** –  AIB interface name 
- `RESORT` (VARCHAR2) **NOT NULL** –  AIB Opera Resort name 
- `PROCESS_START_TIME` (DATE) –  AIB Process Starting Time
- `PROCESS_END_TIME` (DATE) –  AIB Process ending Time includes Response Processing , Upload/Download Requests 
- `PROCESS_STATUS` (VARCHAR2)
- `REQUEST_START_DATE` (DATE) –  AIB Process Request Start Date
- `REQUEST_END_DATE` (DATE) –  AIB Process Request End Date
- `RESPONSE_START_DATE` (DATE) –  AIB Process Response Start Date for this message
- `RESPONSE_END_DATE` (DATE) –  AIB Process Response end Date for this message
- `RESPONSES_RECEIVED` (NUMBER) –  Number of Response Messages Received and Processed
- `TOTAL_RESPONSES` (NUMBER) –  Total Number of Response Messages to be Expected to this Request
- `REMARKS` (VARCHAR2) –  AIB Process Request Failure Reasons & Errors
- `APP_USER_ID` (NUMBER) –  Application User ID of the AIB Process Requestor 
- `APP_USER_NAME` (VARCHAR2) –  Application User Name of the AIB Process Requestor 
- `MACHINE` (VARCHAR2) –  Machine name from which AIB Process Request Initiated
- `TERMINAL` (VARCHAR2) –  Terminal name from which AIB Process Request Initiated

## Synonyms
- opera (weight 4.789999999999991)