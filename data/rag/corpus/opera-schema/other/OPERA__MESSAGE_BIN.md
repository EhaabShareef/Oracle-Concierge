# OPERA.MESSAGE_BIN

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RECIPIENT` (VARCHAR2) **NOT NULL** – Name of the Recipient. 'ALL' to refer to every recipient.
- `EXPIRE_TIME` (DATE) – Time after which the message gets expired.
- `FREQUENCY` (VARCHAR2) – Frequency to broadcast the message.
- `MESSAGE` (VARCHAR2) – Message to be broadcasted.
- `MODULE` (VARCHAR2) – Module name.
- `MESSAGE_ID` (NUMBER) **NOT NULL** – Internal number.
- `PRIORITY` (NUMBER) **NOT NULL** – Priority of the Message to be broadcasted.
- `PROCEDURE_NAME` (VARCHAR2) – Name of the procedure.
- `EXCLUDED_SESSIONS` (VARCHAR2) – Contains a list of sessions which are excluded from message broadcasting.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `SID` (NUMBER) – Session Id to identify the session of the user that needs to get the message if more than one users logs messages.

## Synonyms
- opera (weight 4.789999999999991)