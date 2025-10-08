# OPERA.OPERA_SESSION_DATA

## Columns
- `SESSION_ID` (NUMBER) **NOT NULL** – Unique ID from OPERA_SESSION_DATA_SEQ
- `XML_DATA` (CLOB) **NOT NULL** – Stores extended user data as XML.
- `EXTERNAL_ID` (VARCHAR2) **NOT NULL** – External user ID from EXT_SYSTEMS_USER.
- `CREATED_ON` (DATE) – Date and time the session was created.
- `EXPIRES_ON` (DATE) – Date and time the session expires.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)