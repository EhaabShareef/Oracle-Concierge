# OPERA.MESSAGE_RECV_BIN

## Columns
- `MESSAGE_ID` (NUMBER) **NOT NULL** – Internal
- `RECIPIENT` (VARCHAR2) – Name of the Recipient. 'ALL' to refer to every recipient.
- `SID` (NUMBER) – Session Id to identify the session of the user that needs to get the message if more than one users logs messages.

## Synonyms
- opera (weight 4.789999999999991)