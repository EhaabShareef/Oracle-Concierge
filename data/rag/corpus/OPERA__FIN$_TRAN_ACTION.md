# OPERA.FIN$_TRAN_ACTION

## Columns
- `TERMINAL` (VARCHAR2) – Terminal.
- `MACHINE` (VARCHAR2) – Machine Name.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `FIN_ACTION_ID` (NUMBER) **NOT NULL** – Action Id.
- `FIN_ACTION_DESC` (VARCHAR2) – Action Description.
- `FIN_ACTION_EVENT` (VARCHAR2) **NOT NULL** – Specified Action.
- `REASON_CODE` (VARCHAR2) – Reason Code for Deletes.
- `ADJUST_REASON` (VARCHAR2) – Reason Codes for Adjustments.
- `BUSINESS_DATE` (DATE) – Business Date.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `STATS_PROCESSED_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `FIN_ACTION_TYPE` (VARCHAR2) – Distinguishes if it is coming from Front Office/ AR/ BackOffice.

## Synonyms
- opera (weight 4.789999999999991)