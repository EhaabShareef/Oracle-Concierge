# OPERA.COMMISSION_PROCESS_ACTION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ACTION_ID` (NUMBER) **NOT NULL** – Internal sequence ID.
- `ACTION_DATE` (DATE) – Date of the action.
- `ACTION_TYPE` (VARCHAR2) – Type of action.
- `PREV_VALUE` (VARCHAR2) – Old value before the action.
- `NEW_VALUE` (VARCHAR2) – New value after the action was performed.
- `MACHINE` (VARCHAR2) – Machine the action originated from.
- `NAME_ID` (NUMBER) – Profile ID the action was taken.
- `TERMINAL` (VARCHAR2) – Terminal ID the action was performed.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `RUN_DATE` (DATE) – Internal.
- `INSERT_DATE` (DATE) – The date the record was created.
- `RESV_NAME_ID` (NUMBER) – Reservation ID which current action belongs to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action.

## Synonyms
- opera (weight 4.789999999999991)