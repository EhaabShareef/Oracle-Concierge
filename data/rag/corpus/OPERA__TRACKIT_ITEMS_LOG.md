# OPERA.TRACKIT_ITEMS_LOG

## Columns
- `TRACKIT_LOG_ID` (NUMBER) **NOT NULL** – Unique Trackit Log ID.
- `TRACKIT_ID` (NUMBER) **NOT NULL** – Trackit ID of the item which was changed.
- `CHANGE_TYPE` (VARCHAR2) **NOT NULL** – Type of change.
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `DESCRIPTION` (VARCHAR2) – Description of the change.
- `ORIG_VALUE` (VARCHAR2) – Original value.
- `NEW_VALUE` (VARCHAR2) – New value.
- `MACHINE` (VARCHAR2) – Terminal name.
- `BUSINESS_DATE` (DATE) – Business date the change was made.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who made the change.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the change was made.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.

## Synonyms
- opera (weight 4.789999999999991)