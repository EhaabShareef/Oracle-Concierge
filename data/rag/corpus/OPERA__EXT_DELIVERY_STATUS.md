# OPERA.EXT_DELIVERY_STATUS

> This table supports outbound calls from the database using UTL_HTTP and UTL_SMTP, it temporarily stores HTTP / SMTP Header requests and responses.

## Columns
- `MSG_ID` (NUMBER) **NOT NULL** – Unique ID to identify the message.
- `HTTP_REQUEST_BINARY` (BLOB) – HTTP Request body for binary data.
- `MSG_STATUS` (VARCHAR2) **NOT NULL** – Track the message status.Status can be PENDING, DEQUEUED, SUCCESSFUL, FAILED.
- `HTTP_STATUS_CODE` (VARCHAR2) – Response status code of  the HTTP request.like 1xx,2XX,4XX,5XX
- `HTTP_RESPONSE` (CLOB) – HTTP Response value.Response content type like text/. 
- `HTTP_RESPONSE_BINARY` (BLOB) – HTTP Response in binary.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `REQUEST_INSERT_DATE` (DATE) **NOT NULL** – HTTP Request initiation date and time.
- `REQUEST_COMPLETE_DATE` (DATE) – HTTP Response date and time.
- `RESPONSE_CONTENT_TYPE` (VARCHAR2) – HTTP Response header value returned in response for content_type header.
- `BODY_CHARSET` (VARCHAR2) – Default charset of HTTP Response body.
- `REQUEST_TYPE` (VARCHAR2) – STATUS Record is for UTL_HTTP or UTL_SMTP.
- `HTTP_REQUEST` (CLOB) – HTTP Request body.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `REQUEST_DEQUEUE_DATE` (DATE) – HTTP Request dequeued from AQ date and time.
- `CHAIN_CODE` (VARCHAR2) – Chain Code for the chain to which the property belongs.

## Synonyms
- opera (weight 4.789999999999991)