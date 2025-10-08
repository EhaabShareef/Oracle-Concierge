# OPERA.GUEST_MESSAGES

## Columns
- `MSGID` (NUMBER) **NOT NULL** – Internal number for message
- `MSG_DATE` (DATE) **NOT NULL** – Date message was created
- `OPERATOR` (VARCHAR2) – User who created
- `MESSAGE_TYPE` (VARCHAR2) – Type of message (voice, message)
- `MESSAGE_TEXT` (VARCHAR2) **NOT NULL** – Text of the message
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_RSV_MESSAGES.MSGID **constraint** OPERA.GUEST_MESSAGES.MSGID (confidence 0.9)