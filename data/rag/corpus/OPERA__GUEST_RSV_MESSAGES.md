# OPERA.GUEST_RSV_MESSAGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `MSGID` (NUMBER) **NOT NULL** – Internal message id
- `RECIPIENT` (VARCHAR2) – Name of guest for message
- `STATUS_FLAG` (VARCHAR2) **NOT NULL** – Received or not received
- `STATUS_DATE` (DATE) – Date when the status was changed
- `RECEIVED_BY` (VARCHAR2) – User who received message
- `DESCRIPTION` (VARCHAR2) – Description of the message
- `PRINTED_STATUS` (VARCHAR2) – Message print status
- `PRINTED_DATE` (DATE) – Message print date.
- `SMS_SENT_ON` (DATE) – Last Date when a QRUSH SMS Text message was sent.
- `SMS_SENT_BY` (VARCHAR2) – Last user that sent a QRUSH SMS Text message.
- `SENT_TO_ROOM_YN` (VARCHAR2) – Indicates whether message has been sent to the guest�s room.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_RSV_MESSAGES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.GUEST_RSV_MESSAGES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.GUEST_RSV_MESSAGES.MSGID **constraint** OPERA.GUEST_MESSAGES.MSGID (confidence 0.9)