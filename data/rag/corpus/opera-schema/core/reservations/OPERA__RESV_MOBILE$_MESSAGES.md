# OPERA.RESV_MOBILE$_MESSAGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `MOBILE_MESSAGE_ID` (NUMBER) **NOT NULL** – Unique OPERA Mobile Message ID.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `MESSAGE_TYPE` (VARCHAR2) **NOT NULL** – Mobile Message Type.
- `MESSAGE_STATUS` (VARCHAR2) **NOT NULL** – Message Status.
- `MESSAGE_SOURCE` (VARCHAR2) – Indicates if the message is generated from OPERA.
- `EXTERNAL_GATEWAY_ID` (VARCHAR2) – Unique ID of the Message Gateway/Broker.
- `PENDING_STATUS_DATE` (DATE) – Date and time that OPERA called OXI to send the message.
- `GATEWAY_RESPONSE_DATE` (DATE) – Date and time the Success/Error Flag  response was received.
- `GATEWAY_RESPONSE` (VARCHAR2) – Success/Error Flag sent from the message gateway.
- `FAIL_REASON` (VARCHAR2) – Fail Reason.
- `OLD_ARRIVAL_TIME` (DATE) – Old Arrival Time.
- `NEW_ARRIVAL_TIME` (DATE) – New Arrival Time.
- `ROOM_CATEGORY` (VARCHAR2) – Room Category.
- `ROOM` (VARCHAR2) – Room Number.
- `ACTION_INSTANCE_ID` (NUMBER) – Action Instance ID.
- `FOLIO_NUMBER` (NUMBER) – Folio Number.
- `FOLIO_EMAIL_ADDRESS` (VARCHAR2) – Email Address to which the Folio should be sent.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SEND_FOLIO_TO_EMAIL_YN` (VARCHAR2) – Indicates if the folio should be sent via email after checkout.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_MOBILE$_MESSAGES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESV_MOBILE$_MESSAGES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)